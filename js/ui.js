/**
 * 界面：加载遮罩、上传按钮、双配色切换、圣诞配乐、自定义名字、全屏无干扰放大、首次引导、保存截图、快捷键、状态条。
 */
import { STATE, THEMES } from './config.js';
import { applySceneTheme } from './scene.js';
import { applyTreeTheme } from './tree.js';
import { applyPhotoTheme } from './photos.js';
import { applySnowTheme } from './snow.js';
import { toggleMusic } from './music.js';
import { handleImageUpload } from './photos.js';
import { saveImage } from './capture.js';
import { isDemoMode } from './demo.js';

const SEEN_KEY = 'grand-luxury-tree:onboarded';
const THEME_KEY = 'grand-luxury-tree:theme';
const NAME_KEY = 'grand-luxury-tree:username';

let statusEl = null;
let debugEl = null;
let onboardingEl = null;
let nameModalEl = null;
let titleEl = null;
let nameInputEl = null;
let themeBtnEl = null;
let musicBtnEl = null;
let immersiveBtnEl = null;
let exitImmersiveBtnEl = null;

export function initUI() {
    statusEl = document.getElementById('status-info');
    debugEl = document.getElementById('debug-info');
    onboardingEl = document.getElementById('onboarding');
    nameModalEl = document.getElementById('name-modal');
    titleEl = document.getElementById('main-title');
    nameInputEl = document.getElementById('user-name-input');
    themeBtnEl = document.getElementById('theme-btn');
    musicBtnEl = document.getElementById('music-btn');
    immersiveBtnEl = document.getElementById('immersive-btn');
    exitImmersiveBtnEl = document.getElementById('exit-immersive-btn');

    document.getElementById('file-input').addEventListener('change', handleImageUpload);
    document.getElementById('folder-input').addEventListener('change', handleImageUpload);
    document.getElementById('save-btn').addEventListener('click', onSave);
    document.getElementById('help-btn').addEventListener('click', () => toggleOnboarding(true));
    document.getElementById('onboarding-close').addEventListener('click', () => toggleOnboarding(false));

    document.getElementById('name-btn')?.addEventListener('click', () => toggleNameModal(true));
    titleEl?.addEventListener('click', () => {
        if (!document.body.classList.contains('immersive-mode')) toggleNameModal(true);
    });
    document.getElementById('name-confirm-btn')?.addEventListener('click', () => toggleNameModal(false));
    document.getElementById('name-clear-btn')?.addEventListener('click', () => {
        if (nameInputEl) nameInputEl.value = '';
        updateTitle('');
        writeStorage(NAME_KEY, '');
        toggleNameModal(false);
    });
    nameModalEl?.addEventListener('click', (e) => {
        if (e.target === nameModalEl) toggleNameModal(false);
    });

    themeBtnEl?.addEventListener('click', onToggleTheme);
    musicBtnEl?.addEventListener('click', onToggleMusic);
    immersiveBtnEl?.addEventListener('click', () => setImmersiveMode(true));
    exitImmersiveBtnEl?.addEventListener('click', () => setImmersiveMode(false));

    initUserName();
    initSavedTheme();

    document.addEventListener('fullscreenchange', onFullscreenChange);
    window.addEventListener('keydown', onKeyDown);

    if (!isDemoMode() && !hasSeenOnboarding()) toggleOnboarding(true);
}

/* ---------- 用户名定制 ---------- */

function initUserName() {
    if (!nameInputEl) return;

    const saved = readStorage(NAME_KEY);
    if (saved) {
        nameInputEl.value = saved;
        updateTitle(saved);
    }

    nameInputEl.addEventListener('input', (e) => {
        const name = e.target.value.trim();
        updateTitle(name);
        writeStorage(NAME_KEY, name);
    });

    nameInputEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === 'Escape') {
            toggleNameModal(false);
        }
    });
}

function toggleNameModal(show) {
    if (!nameModalEl) return;
    nameModalEl.hidden = !show;
    if (show && nameInputEl) {
        requestAnimationFrame(() => {
            nameInputEl.focus();
            nameInputEl.select();
        });
    }
}

function updateTitle(name) {
    if (!titleEl) return;
    titleEl.textContent = name ? `Merry Christmas, ${name}` : 'Merry Christmas';
}

/* ---------- 鎏金 / 银白 / 樱花粉三配色循环切换 ---------- */

const THEME_ORDER = ['gold', 'silver', 'sakura'];
const NEXT_THEME_LABEL = {
    gold: '切换银白配色',
    silver: '切换樱花粉',
    sakura: '切换鎏金配色',
};

function initSavedTheme() {
    const saved = readStorage(THEME_KEY);
    const initial = saved && THEMES[saved] ? saved : 'gold';
    applyTheme(initial, false);
}

function onToggleTheme() {
    const idx = THEME_ORDER.indexOf(STATE.theme);
    const next = THEME_ORDER[(idx + 1) % THEME_ORDER.length];
    applyTheme(next, true);
}

export function applyTheme(themeId, persist = true) {
    const theme = THEMES[themeId] || THEMES.gold;
    STATE.theme = theme.id;

    document.documentElement.dataset.theme = theme.id;
    applySceneTheme(theme);
    applyTreeTheme(theme);
    applyPhotoTheme(theme);
    applySnowTheme(theme);

    if (themeBtnEl) {
        themeBtnEl.textContent = NEXT_THEME_LABEL[theme.id] || '切换配色';
    }
    if (persist) {
        writeStorage(THEME_KEY, theme.id);
    }
}

/* ---------- 圣诞背景配乐 ---------- */

function onToggleMusic() {
    const nowPlaying = toggleMusic();
    if (!musicBtnEl) return;
    musicBtnEl.textContent = nowPlaying ? '暂停圣诞配乐' : '播放圣诞配乐';
    musicBtnEl.classList.toggle('is-active', nowPlaying);
}

/* ---------- 全屏无干扰放大模式 ---------- */

function setImmersiveMode(enable) {
    document.body.classList.toggle('immersive-mode', enable);

    if (enable) {
        nameInputEl?.blur();
        const root = document.documentElement;
        if (root.requestFullscreen && !document.fullscreenElement) {
            root.requestFullscreen().catch(() => {
                // 浏览器拦截或不支持全屏时，仍保持页内无干扰放大状态
            });
        }
    } else if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
    }
}

function onFullscreenChange() {
    // 用户按 Esc 退出系统全屏时，同步恢复界面控件
    if (!document.fullscreenElement && document.body.classList.contains('immersive-mode')) {
        document.body.classList.remove('immersive-mode');
    }
}

/* ---------- 首次引导 ---------- */

function hasSeenOnboarding() {
    return readStorage(SEEN_KEY) === '1';
}

function toggleOnboarding(show) {
    if (!onboardingEl) return;
    onboardingEl.hidden = !show;

    if (!show) {
        writeStorage(SEEN_KEY, '1');
    }
}

/* ---------- 保存图片 ---------- */

async function onSave(e) {
    const btn = e.currentTarget;
    const label = btn.textContent;
    btn.disabled = true;
    btn.textContent = '保存中…';

    try {
        const ok = await saveImage();
        btn.textContent = ok ? '已保存' : '保存失败';
    } catch (err) {
        console.error('[tree] 保存图片失败', err);
        btn.textContent = '保存失败';
    }

    setTimeout(() => {
        btn.textContent = label;
        btn.disabled = false;
    }, 1600);
}

/* ---------- 快捷键 ---------- */

function onKeyDown(e) {
    // 在输入框里打字时不触发快捷键
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (isDemoMode()) return;

    if (e.key === 'Escape') {
        if (document.body.classList.contains('immersive-mode')) {
            setImmersiveMode(false);
        }
        toggleNameModal(false);
        toggleOnboarding(false);
        return;
    }

    switch (e.key.toLowerCase()) {
        case 'h':
            document.body.classList.toggle('ui-hidden-all');
            break;
        case 'd':
            document.body.classList.toggle('debug-visible');
            break;
        case 't':
            STATE.mode = 'TREE';
            STATE.focusTarget = null;
            break;
        case 's':
            STATE.mode = 'SCATTER';
            STATE.focusTarget = null;
            break;
    }
}

/* ---------- 工具函数 ---------- */

function readStorage(key) {
    try {
        return localStorage.getItem(key);
    } catch {
        return null;
    }
}

function writeStorage(key, value) {
    try {
        if (value) localStorage.setItem(key, value);
        else localStorage.removeItem(key);
    } catch {
        // 隐私模式下忽略存储失败
    }
}

/* ---------- 状态显示 ---------- */

/** 面向用户的一行提示。 */
export function setStatus(text) {
    if (statusEl) statusEl.textContent = text;
}

/** 手势原始数值，只有按过 D 才可见。 */
export function setDebug(text) {
    if (debugEl) debugEl.textContent = text;
}

export function hideLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return;
    loader.style.opacity = '0';
    setTimeout(() => loader.remove(), 800);
}
