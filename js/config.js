/**
 * 全局配置与运行时状态。
 * 想调效果基本只改这一个文件就够了。
 */

export const THEMES = {
    gold: {
        id: 'gold',
        label: '鎏金圣诞',
        bg: 0x050d1a,
        fog: 0x050d1a,
        fogDensity: 0.015,
        bloom: { threshold: 0.65, strength: 0.5, radius: 0.4 },
        lights: {
            ambient: { color: 0xffffff, intensity: 0.6 },
            inner: { color: 0xffaa00, intensity: 2.0 },
            spotPrimary: { color: 0xffcc66, intensity: 1200 },
            spotSecondary: { color: 0x6688ff, intensity: 800 },
            fill: { color: 0xffeebb, intensity: 0.8 },
        },
        materials: {
            primary: { color: 0xffd966, emissive: 0x443300, emissiveIntensity: 0.3, metalness: 1.0, roughness: 0.1 },
            body: { color: 0x03180a, emissive: 0x002200, emissiveIntensity: 0.2, metalness: 0.2, roughness: 0.8 },
            accent: { color: 0x990000, emissive: 0x330000, emissiveIntensity: 0.25, metalness: 0.3, roughness: 0.2 },
            cane: { color: 0xffffff, emissive: 0x000000, emissiveIntensity: 0 },
            star: { color: 0xffdd88, emissive: 0xffaa00 },
            dust: { color: 0xffeebb, opacity: 0.8 },
            frame: { color: 0xffd966, emissive: 0x000000, emissiveIntensity: 0 },
            link: { color: 0xffdf88 },
            snow: { color: 0xffffff, opacity: 0.8 },
        },
    },
    silver: {
        id: 'silver',
        label: '银白冰雪',
        bg: 0x03060e,
        fog: 0x050b18,
        fogDensity: 0.015,
        bloom: { threshold: 0.6, strength: 0.66, radius: 0.54 },
        lights: {
            ambient: { color: 0xdbeaff, intensity: 0.45 },
            inner: { color: 0xcce4ff, intensity: 2.6 },
            spotPrimary: { color: 0xf0f6ff, intensity: 1350 },
            spotSecondary: { color: 0x4f8eff, intensity: 1100 },
            fill: { color: 0xd4e4f7, intensity: 0.65 },
        },
        materials: {
            primary: { color: 0xeef5ff, emissive: 0x5c7ca8, emissiveIntensity: 0.34, metalness: 0.98, roughness: 0.06 },
            body: { color: 0x050e1c, emissive: 0x040d1e, emissiveIntensity: 0.22, metalness: 0.62, roughness: 0.36 },
            accent: { color: 0x54a8ff, emissive: 0x1b5eb8, emissiveIntensity: 0.68, metalness: 0.85, roughness: 0.1 },
            cane: { color: 0xd6ecff, emissive: 0x264466, emissiveIntensity: 0.26 },
            star: { color: 0xf7fbff, emissive: 0x9bd2ff },
            dust: { color: 0xe8f5ff, opacity: 0.92 },
            frame: { color: 0xdce9f7, emissive: 0x2a425e, emissiveIntensity: 0.24 },
            link: { color: 0xbde2ff },
            snow: { color: 0xeef7ff, opacity: 0.95 },
        },
    },
    sakura: {
        id: 'sakura',
        label: '樱花粉雪',
        bg: 0x0d0611,
        fog: 0x14081b,
        fogDensity: 0.015,
        bloom: { threshold: 0.58, strength: 0.65, radius: 0.54 },
        lights: {
            ambient: { color: 0xffe6f2, intensity: 0.48 },
            inner: { color: 0xffa6cf, intensity: 2.5 },
            spotPrimary: { color: 0xfff0f7, intensity: 1320 },
            spotSecondary: { color: 0xc27bff, intensity: 980 },
            fill: { color: 0xffd8ea, intensity: 0.7 },
        },
        materials: {
            primary: { color: 0xffcfe3, emissive: 0xb05280, emissiveIntensity: 0.36, metalness: 0.92, roughness: 0.08 },
            body: { color: 0x1b0b18, emissive: 0x140714, emissiveIntensity: 0.24, metalness: 0.56, roughness: 0.38 },
            accent: { color: 0xff5c9e, emissive: 0xa61d5c, emissiveIntensity: 0.66, metalness: 0.82, roughness: 0.12 },
            cane: { color: 0xffe6f2, emissive: 0x5c2745, emissiveIntensity: 0.26 },
            star: { color: 0xfff2f8, emissive: 0xff94c4 },
            dust: { color: 0xffd9eb, opacity: 0.92 },
            frame: { color: 0xf7c6da, emissive: 0x57263d, emissiveIntensity: 0.24 },
            link: { color: 0xffb8da },
            snow: { color: 0xffeef6, opacity: 0.94 },
        },
    },
};

export const CONFIG = {
    colors: {
        bg: 0x050d1a,            // 深邃午夜蓝
        fog: 0x050d1a,
        champagneGold: 0xffd966,
        deepGreen: 0x03180a,
        accentRed: 0x990000,
    },

    /**
     * 粒子数量按设备能力分档。
     * 全部装饰物 + 金尘都走 InstancedMesh，所以数量再大也只有个位数 draw call，
     * 真正的瓶颈是每帧要在 JS 里合成多少个矩阵 —— 手机上降档就是降这个。
     */
    quality: {
        high:   { count: 1500, dustCount: 2000, snowCount: 1000, pixelRatio: 2 },
        medium: { count: 1000, dustCount: 1200, snowCount: 600,  pixelRatio: 1.5 },
        low:    { count: 700,  dustCount: 700,  snowCount: 400,  pixelRatio: 1 },
    },

    particles: {
        // count / dustCount / snowCount 由 applyQuality() 在启动时按设备填入
        treeHeight: 24,
        treeRadius: 8,
    },

    render: {
        // pixelRatio 同样由 applyQuality() 填入
    },

    camera: {
        z: 50,
        minDistance: 15,
        maxDistance: 120,
    },

    photos: {
        maxCount: 120,           // 上限，防止选中一个上千张的文件夹后显存爆掉
        loops: 3,                // 照片沿树身螺旋绕几圈
        placeholderCount: 5,     // 一张照片都加载不到时挂几张占位图
    },

    preload: {
        /**
         * 把照片放进 ./images/，再建一个 images/manifest.json 列出文件名即可自动加载。
         * 参考 images/manifest.example.json。没有这个文件就静默跳过 —— 不会产生 404 刷屏。
         */
        manifest: './images/manifest.json',

        // 没有任何本地照片时的兜底示例图（来自 Unsplash）
        fallbackImages: [
            'https://images.unsplash.com/photo-1543589077-47d81606c1bf?q=80&w=600',
            'https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?q=80&w=600',
            'https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=600',
        ],
    },

    gestures: {
        fistExtensionRatio: 1.5,   // 低于此值判定为握拳
        openExtensionRatio: 1.7,   // 高于此值判定为张开
        pinchRatio: 0.35,          // 低于此值判定为捏合
        minHandSize: 0.02,         // 手太小（太远）时忽略，避免抖动
    },
};

/** 运行时状态，模块之间共享读写。 */
export const STATE = {
    mode: 'TREE',                  // TREE | SCATTER | FOCUS
    theme: 'gold',                 // gold | silver
    focusTarget: null,
    hand: { detected: false, x: 0, y: 0 },
    rotation: { x: 0, y: 0 },
    userControllingCamera: false,  // 鼠标拖拽期间暂停自转
};

/**
 * 按设备能力挑一档画质，并把结果写回 CONFIG.particles。
 *
 * 判断依据有意保守：手机上跑满 1500 个装饰物 + 2000 粒金尘 + Bloom 会直接掉到
 * 十几帧，宁可少一点也要保证顺滑 —— 卡顿比粒子少更劝退。
 * 想强制某一档可以加 URL 参数：?quality=high|medium|low
 */
export function applyQuality() {
    const forced = new URLSearchParams(location.search).get('quality');
    // 必须用 hasOwnProperty：CONFIG.quality 是普通对象字面量，?quality=toString
    // 之类会顺着原型链取到函数，通过真值判断后解构出一堆 undefined，
    // 最终 setPixelRatio(NaN) 把画布尺寸变成 0，用户看到的是一片空白。
    const valid = forced !== null && Object.prototype.hasOwnProperty.call(CONFIG.quality, forced);
    const tier = valid ? forced : detectTier();

    const { count, dustCount, snowCount, pixelRatio } = CONFIG.quality[tier];
    Object.assign(CONFIG.particles, { count, dustCount, snowCount });
    Object.assign(CONFIG.render, { pixelRatio });
    CONFIG.activeQuality = tier;

    return tier;
}

function detectTier() {
    // 粗略指针 = 触摸屏，基本等同于手机 / 平板
    const isTouch = window.matchMedia?.('(pointer: coarse)').matches;
    const cores = navigator.hardwareConcurrency || 4;
    const narrow = Math.min(window.innerWidth, window.innerHeight) < 500;

    if (isTouch && (narrow || cores <= 4)) return 'low';
    if (isTouch || cores <= 4) return 'medium';
    return 'high';
}
