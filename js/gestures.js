/**
 * MediaPipe 手势识别。
 *
 * 设计前提：这一整块都是「锦上添花」。没有摄像头、用户拒绝授权、CDN 连不上，
 * 都只会让手势失效，绝不能影响 3D 场景的渲染 —— 旧版本把 `await initMediaPipe()`
 * 放在 init() 里且没有兜底，模型下载一失败就永远停在 loading 界面。
 */
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';
import { CONFIG, STATE } from './config.js';
import { particleSystem } from './particle.js';
import { setStatus, setDebug } from './ui.js';

const WASM_PATH = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.3/wasm';
const MODEL_PATH =
    'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';

const MODE_LABEL = {
    TREE: '握拳 · 聚成树',
    SCATTER: '张开 · 星云',
    FOCUS: '捏合 · 看照片',
};

// 连续出错多少帧尝试切 CPU 兜底
const FALLBACK_LIMIT = 10;
const ERROR_LIMIT = 30;
const DETECT_INTERVAL_MS = 33; // ~30fps

let visionFileset = null;
let handLandmarker = null;
let usingCpuFallback = false;
let fallbackInProgress = false;
let video = null;
let enhanceCanvas = null;
let enhanceCtx = null;
let lastDetectTime = 0;
let lastTimestampMs = 0;
let consecutiveErrors = 0;

function createLandmarkerOptions(delegate) {
    return {
        baseOptions: { modelAssetPath: MODEL_PATH, delegate },
        runningMode: 'VIDEO',
        numHands: 1,
        // 调低置信度门槛，显著提升全屏暗光环境下的手势识别与持续追踪稳定性
        minHandDetectionConfidence: 0.3,
        minHandPresenceConfidence: 0.3,
        minTrackingConfidence: 0.3,
    };
}

/** 离屏低分画布实时提亮增对比，专供 MediaPipe 暗光识别使用。 */
function getEnhancedFrame(srcVideo) {
    if (!enhanceCanvas) {
        enhanceCanvas = document.createElement('canvas');
        enhanceCanvas.width = 320;
        enhanceCanvas.height = 240;
        enhanceCtx = enhanceCanvas.getContext('2d', { willReadFrequently: false });
    }
    if (!enhanceCtx) return srcVideo;
    enhanceCtx.filter = 'brightness(1.45) contrast(1.18)';
    enhanceCtx.drawImage(srcVideo, 0, 0, enhanceCanvas.width, enhanceCanvas.height);
    return enhanceCanvas;
}

/** @returns {Promise<boolean>} 手势是否成功启用 */
export async function initGestures() {
    video = document.getElementById('webcam');

    try {
        visionFileset = await FilesetResolver.forVisionTasks(WASM_PATH);
        handLandmarker = await HandLandmarker.createFromOptions(visionFileset, createLandmarkerOptions('GPU'));
    } catch (err) {
        console.warn('[tree] 手势模型加载失败，仅鼠标模式可用', err);
        disableWebcamUI('手势模型加载失败 · 鼠标仍可操作');
        return false;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
        disableWebcamUI('此浏览器不支持摄像头 · 鼠标仍可操作');
        return false;
    }

    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: { width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30 } },
        });
        video.srcObject = stream;
        video.addEventListener('loadeddata', predictWebcam, { once: true });
        document.addEventListener('fullscreenchange', resumeWebcamAfterFullscreen);
        setStatus('摄像头已开启，伸手试试');
        return true;
    } catch (err) {
        console.warn('[tree] 摄像头不可用', err);
        disableWebcamUI('摄像头不可用 · 鼠标仍可操作');
        return false;
    }
}

function disableWebcamUI(message) {
    const wrapper = document.getElementById('webcam-wrapper');
    if (wrapper) wrapper.style.display = 'none';
    setStatus(message);
}

function resumeWebcamAfterFullscreen() {
    lastDetectTime = 0;
    if (video?.srcObject && video.paused) {
        video.play().catch(() => {});
    }
}

async function switchToCpuFallback() {
    if (usingCpuFallback || fallbackInProgress || !visionFileset) return;
    fallbackInProgress = true;
    try {
        const cpuLandmarker = await HandLandmarker.createFromOptions(visionFileset, createLandmarkerOptions('CPU'));
        handLandmarker?.close?.();
        handLandmarker = cpuLandmarker;
        usingCpuFallback = true;
        consecutiveErrors = 0;
        console.info('[tree] 已自动切换至 CPU 手势识别模式');
    } catch (err) {
        console.warn('[tree] 切换 CPU 手势模式失败', err);
    } finally {
        fallbackInProgress = false;
    }
}

function predictWebcam() {
    requestAnimationFrame(predictWebcam);

    if (!handLandmarker || fallbackInProgress || !video || video.readyState < 2 || !video.videoWidth) return;
    if (video.paused && video.srcObject) {
        video.play().catch(() => {});
        return;
    }

    const now = performance.now();
    if (now - lastDetectTime < DETECT_INTERVAL_MS) return;
    lastDetectTime = now;

    // MediaPipe 要求时间戳严格单调递增
    const ts = Math.max(Math.floor(now), lastTimestampMs + 1);
    lastTimestampMs = ts;

    try {
        processGestures(handLandmarker.detectForVideo(getEnhancedFrame(video), ts));
    } catch (err) {
        consecutiveErrors++;
        if (consecutiveErrors === FALLBACK_LIMIT && !usingCpuFallback) {
            switchToCpuFallback();
        } else if (consecutiveErrors === ERROR_LIMIT) {
            console.warn(`[tree] 手势识别连续 ${ERROR_LIMIT} 帧出错，已降级为鼠标操作`, err);
            setStatus('手势识别异常 · 鼠标仍可操作');
        }
        return;
    }

    consecutiveErrors = 0;
}

/**
 * 用「相对比例」而非绝对像素距离判定手势，
 * 这样手离摄像头远近不同也能稳定识别。
 */
function processGestures(result) {
    if (!result.landmarks?.length) {
        STATE.hand.detected = false;
        setStatus('未检测到手');
        setDebug('—');
        return;
    }

    const lm = result.landmarks[0];
    const wrist = lm[0];
    const middleMCP = lm[9];   // 中指指根

    // 以「手腕→中指指根」为基准长度，抵消远近带来的尺度差异。
    // 这道门槛必须在写 STATE.hand 之前：手太小说明人离得很远或识别不稳，
    // 此时的坐标抖得厉害，一旦写进去就会直接甩动 SCATTER 模式下的视角。
    const handSize = Math.hypot(middleMCP.x - wrist.x, middleMCP.y - wrist.y);
    if (handSize < CONFIG.gestures.minHandSize) {
        STATE.hand.detected = false;
        return;
    }

    STATE.hand.detected = true;

    // 取负号做镜像：预览画面用 CSS scaleX(-1) 翻转过（照镜子的直觉），
    // 而 MediaPipe 给的是未翻转的原始坐标。不翻的话，用户看着预览里手往右移，
    // 树却往反方向转 —— 画面和操作对不上。
    STATE.hand.x = -(middleMCP.x - 0.5) * 2;
    STATE.hand.y = (middleMCP.y - 0.5) * 2;

    const tips = [lm[8], lm[12], lm[16], lm[20]];
    const avgTipDist =
        tips.reduce((sum, t) => sum + Math.hypot(t.x - wrist.x, t.y - wrist.y), 0) / tips.length;

    const extensionRatio = avgTipDist / handSize;
    const pinchRatio = Math.hypot(lm[4].x - lm[8].x, lm[4].y - lm[8].y) / handSize;

    setDebug(
        `size ${handSize.toFixed(3)} · ext ${extensionRatio.toFixed(2)} · pinch ${pinchRatio.toFixed(2)}`
    );

    const g = CONFIG.gestures;

    // 先判握拳：否则大拇指贴近食指时会被误判成「捏合」
    if (extensionRatio < g.fistExtensionRatio) {
        STATE.mode = 'TREE';
        STATE.focusTarget = null;
    } else if (pinchRatio < g.pinchRatio) {
        if (STATE.mode !== 'FOCUS') {
            STATE.mode = 'FOCUS';
            const photos = particleSystem.filter((p) => p.type === 'PHOTO');
            STATE.focusTarget = photos.length
                ? photos[Math.floor(Math.random() * photos.length)].mesh
                : null;
        }
    } else if (extensionRatio > g.openExtensionRatio) {
        STATE.mode = 'SCATTER';
        STATE.focusTarget = null;
    }

    setStatus(MODE_LABEL[STATE.mode] ?? STATE.mode);
}
