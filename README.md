<div align="center">

# 🎄 手势控制 3D 粒子圣诞树（三配色互动版）

**挥挥手，让由数千发光粒子组成的 3D 圣诞树聚散成星云；支持鎏金圣诞 / 银白冰雪 / 樱花粉雪三配色、照片墙、圣诞配乐、专属署名与全屏无干扰沉浸模式。**

[**▶ 在线体验**](https://yulindian.github.io/gesture-christmas-tree-3d/) · [GitHub 仓库](https://github.com/yulindian/gesture-christmas-tree-3d)

[![Live Demo](https://img.shields.io/badge/demo-online-d4af37?style=flat-square)](https://yulindian.github.io/gesture-christmas-tree-3d/)
[![Three.js](https://img.shields.io/badge/three.js-r160-000000?style=flat-square&logo=three.js&logoColor=white)](https://threejs.org/)
[![MediaPipe](https://img.shields.io/badge/MediaPipe-hand%20tracking-00897b?style=flat-square)](https://developers.google.com/mediapipe)
[![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

</div>

---

## 🖼️ 三配色实拍展示

| ✨ 鎏金圣诞（暖金复古） | ❄️ 银白冰雪（极夜星河） | 🌸 樱花粉雪（夜樱浪漫） |
| :---: | :---: | :---: |
| <img src="assets/preview-gold.png" alt="鎏金圣诞配色效果" width="280"> | <img src="assets/preview-silver.png" alt="银白冰雪配色效果" width="280"> | <img src="assets/preview-sakura.png" alt="樱花粉雪配色效果" width="280"> |

---

## ✨ 项目简介与定制亮点

本项目基于优秀开源项目 **[Timo8848/gesture-Christmas_tree-3d_with_photo](https://github.com/Timo8848/gesture-Christmas_tree-3d_with_photo)**（以及上游 **[electronicminer/gesture-Christmas_tree-3d_with_photo](https://github.com/electronicminer/gesture-Christmas_tree-3d_with_photo)**）进行二次定制与体验增强。

纯前端零构建依赖，无需安装 Node 打包工具，打开本地静态服务或部署到 GitHub Pages 即可体验：

- **复古磨砂中文界面**：古典中文字体（`Cormorant Garamond` + `ZCOOL XiaoWei` + `Noto Serif SC`）搭配微光胶囊按钮，全部操作提示收纳于「操作说明」弹窗，画面干净克制。
- **鎏金圣诞 / 银白冰雪 / 樱花粉雪三配色一键热切换**：实时切换背景、雾效、Bloom 辉光、灯光、树身粒子、树顶星芒、环绕星尘、底部氛围光晕与相框边框，切换时完整保留已上传的所有照片。
- **无遮挡专属署名**：点击顶部标题或右上角 **`定制署名`** 按钮弹出复古署名卡片，实时定制 `Merry Christmas, <你的名字>` 并本地记忆，平时零占位、不遮挡树顶星光。
- **放大沉浸（无干扰）模式**：点击 **`放大沉浸`** 进入全屏纯净视图，自动隐藏所有控制按钮、摄像头小窗与状态栏，仅保留极淡的悬停「退出放大」按钮（或按 `Esc` 恢复）。
- **内置圣诞八音盒配乐**：基于 Web Audio API 本地合成 *Jingle Bells* + *We Wish You a Merry Christmas* 柔和循环配乐，离线可用、无外链失效风险。
- **隔空手势 + 照片记忆墙**：基于 Three.js + Google MediaPipe Hands，支持单选多图或一键导入整个相册文件夹，生成环绕圣诞树的拍立得记忆画廊。

---

## 🤖 给 AI 助手 / Vibe Coding 用户的应用方案

如果你不熟悉前端代码，准备把这个项目交给 **AI 编程助手**（如 Antigravity、Cursor、Claude Code、Codex、Windsurf 等）帮你运行、魔改或做一份送给朋友的专属圣诞礼物，可以直接参考下面这套方案：

### 1. 直接复制给 AI 的指令模板

- **本地一键运行**：
  > 请帮我拉取 `https://github.com/yulindian/gesture-christmas-tree-3d`，用本地静态服务器启动（不要直接打开 `file://`），给我一个 `http://localhost` 预览地址。

- **定制送给朋友的专属版本（改默认名字 + 预置照片 + 默认银白配色）**：
  > 请帮我基于这个项目定制一份圣诞礼物版：把默认标题署名改成“XX”，默认配色设为 `silver`（银白冰雪），把我提供的这几张照片放到 `images/` 目录并自动生成 `images/manifest.json`，最后帮我部署到我的 GitHub Pages 并给我一个可直接打开的链接。

- **新增第三套配色（如樱花粉 / 极光紫）**：
  > 请参考 `js/config.js` 里的 `THEMES` 和 `css/style.css` 里的 `:root[data-theme='...']`，再增加一套「樱花粉雪」配色，并在 `js/ui.js` 的主题切换按钮里支持三套配色循环切换。

- **替换成自己的 MP3 背景音乐**：
  > 请把 `js/music.js` 改成优先播放本地 `assets/bgm.mp3`（支持循环与音量淡入淡出），同时保留右上角「播放圣诞配乐 / 暂停圣诞配乐」开关按钮。

### 2. AI 改造坐标速查表（让 AI 一步改到位）

| 想改什么 | 目标文件 | 关键位置 / 说明 |
| :--- | :--- | :--- |
| **配色、光照、Bloom 辉光** | `js/config.js` + `css/style.css` | 修改 `THEMES` 中的 3D 颜色参数与 CSS 变量 `:root[data-theme='...']` |
| **默认标题、署名与按钮文案** | `index.html` + `js/ui.js` | 修改 `#main-title`、`updateTitle()` 及弹窗内容 |
| **手势灵敏度与识别阈值** | `js/config.js` + `js/gestures.js` | 调整 `CONFIG.gestures` 中的 `fistExtensionRatio`、`openExtensionRatio`、`pinchRatio` |
| **背景音乐旋律或音频源** | `js/music.js` | 修改 `MELODY` 音符序列，或替换为 `<audio>` 播放本地 MP3 |
| **照片数量上限与螺旋圈数** | `js/config.js` + `js/photos.js` | 调整 `CONFIG.photos.maxCount`、`loops` 或 `updatePhotoLayout()` |
| **预置默认相册（免手动上传）** | `images/manifest.json` | 放照片进 `images/` 并把文件名写进 `manifest.json` 数组即可自动加载 |

---

## 🎮 玩法说明

### 🖐️ 手势控制（需授权摄像头）

| 手势 | 效果 |
| --- | --- |
| **✊ 握紧拳头** | 粒子聚合成旋转的 3D 圣诞树 |
| **🖐️ 张开手掌** | 炸裂散开成星云，移动手掌控制旋转视角 |
| **🤏 捏合手指** | 随机抓取一张照片放大到眼前 |

> 摄像头为可选项。未开启摄像头、拒绝授权或离线环境无法加载手势模型时，不影响 3D 画面显示，仍可用鼠标和键盘正常操作。

### 🖱️ 鼠标与快捷键

| 操作 | 效果 |
| --- | --- |
| 左键拖拽 / 滚轮 | 旋转视角 / 缩放距离 |
| 点击顶部标题或 `定制署名` | 修改或清空专属圣诞署名 |
| 点击 `切换银白配色` / `切换鎏金配色` | 一键切换双配色主题 |
| 点击 `播放圣诞配乐` / `暂停圣诞配乐` | 开关圣诞八音盒背景音乐 |
| 点击 `放大沉浸` | 进入无干扰全屏欣赏模式 |
| <kbd>Esc</kbd> | 退出放大沉浸模式 / 关闭弹窗 |
| <kbd>H</kbd> | 隐藏或恢复全部 UI |
| <kbd>T</kbd> / <kbd>S</kbd> | 手动切换「聚成树」/「散开星云」 |
| <kbd>D</kbd> | 显示或隐藏手势识别调试数值 |

---

## 🖼️ 上传自己的照片

1. **选择照片**：手动挑选单张或多张图片实时挂到圣诞树上。
2. **选择文件夹**：一次性批量导入整个相册文件夹（最多 120 张）。
3. **目录预加载**：将照片放入 `images/`，并参考 `images/manifest.example.json` 创建 `images/manifest.json` 列出文件名：
   ```json
   ["photo-01.jpg", "photo-02.jpg", "photo-03.png"]
   ```

---

## 🚀 本地运行

⚠️ **请勿直接双击 `index.html`**。浏览器出于安全策略限制，ES Modules 与摄像头权限必须在 `http://localhost` 或 `https://` 下才能正常工作。

```bash
git clone https://github.com/yulindian/gesture-christmas-tree-3d.git
cd gesture-christmas-tree-3d

# Python 3
python -m http.server 8123
# 或 Node.js
npx http-server -p 8123
```

然后在浏览器打开：`http://localhost:8123`

### 可选 URL 参数

| 参数 | 作用 |
| --- | --- |
| `?demo=1` | 自动循环演示模式（聚成树 → 散开 → 看照片），适合录屏或大屏展示 |
| `?quality=high\|medium\|low` | 手动指定画质档位（默认按设备性能自动适配） |

---

## 🙏 致谢 (Acknowledgements)

本项目站在两位优秀开源作者的肩膀上完成，非常感谢他们的创意与开源贡献：

- 感谢原作者 **[@Timo8848](https://github.com/Timo8848)** 开源的工程化版本：[Timo8848/gesture-Christmas_tree-3d_with_photo](https://github.com/Timo8848/gesture-Christmas_tree-3d_with_photo)
- 感谢上游原作者 **[@electronicminer](https://github.com/electronicminer)** 的最初创意与开源实现：[electronicminer/gesture-Christmas_tree-3d_with_photo](https://github.com/electronicminer/gesture-Christmas_tree-3d_with_photo)

---

## 📄 License

本项目遵循 MIT 协议开源，详见 [LICENSE](LICENSE)。
