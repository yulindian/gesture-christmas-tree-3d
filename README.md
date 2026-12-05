<div align="center">

# 🎄 手势控制 3D 粒子圣诞树（双配色互动版）

**挥挥手，让由数千发光粒子组成的 3D 圣诞树聚散成星云；支持鎏金圣诞 / 银白冰雪双配色、照片墙、圣诞配乐与全屏无干扰沉浸模式。**

[![Three.js](https://img.shields.io/badge/three.js-r160-000000?style=flat-square&logo=three.js&logoColor=white)](https://threejs.org/)
[![MediaPipe](https://img.shields.io/badge/MediaPipe-hand%20tracking-00897b?style=flat-square)](https://developers.google.com/mediapipe)
[![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

<img src="assets/og-image.png" alt="3D Interactive Christmas Tree" width="820">

</div>

---

## ✨ 项目简介与定制亮点

本项目基于优秀开源项目 **[Timo8848/gesture-Christmas_tree-3d_with_photo](https://github.com/Timo8848/gesture-Christmas_tree-3d_with_photo)**（以及上游 **[electronicminer/gesture-Christmas_tree-3d_with_photo](https://github.com/electronicminer/gesture-Christmas_tree-3d_with_photo)**）进行二次定制与体验增强。

纯前端零构建依赖，无需安装 Node 打包工具，打开本地静态服务或部署到 GitHub Pages 即可体验：

- **全中文操作界面**：右上角控制按钮、加载提示、首次引导与交互提示全部中文化。
- **鎏金圣诞 / 银白冰雪双配色一键切换**：实时热切换背景、雾效、Bloom 辉光、灯光、树身粒子、树顶星光、飘雪与相框边框，切换时保留已上传的所有照片。
- **放大沉浸（无干扰）模式**：点击「放大沉浸」即可进入全屏纯净视角，自动隐藏所有控制按钮、输入框、摄像头小窗与状态栏，仅保留极淡的悬停「退出放大」按钮（或按 `Esc` 退出）。
- **内置圣诞八音盒配乐**：基于 Web Audio API 本地合成 *Jingle Bells* + *We Wish You a Merry Christmas* 柔和循环配乐，离线可用、无外链失效风险。
- **自定义用户名标题**：在顶部输入框输入名字后，实时展示为 `Merry Christmas, <你的名字>` 并自动本地记忆。
- **隔空手势 + 照片记忆墙**：基于 Three.js + Google MediaPipe Hands，支持上传本地照片或整个文件夹，生成环绕圣诞树的拍立得记忆画廊。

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
| 点击 `切换银白配色` / `切换鎏金配色` | 一键切换双配色主题 |
| 点击 `播放圣诞配乐` / `暂停圣诞配乐` | 开关圣诞八音盒背景音乐 |
| 点击 `放大沉浸` | 进入无干扰全屏欣赏模式 |
| <kbd>Esc</kbd> | 退出放大沉浸模式 / 关闭引导弹窗 |
| <kbd>H</kbd> | 隐藏或恢复全部 UI |
| <kbd>T</kbd> / <kbd>S</kbd> | 手动切换「聚成树」/「散开星云」 |
| <kbd>D</kbd> | 显示或隐藏手势识别调试数值 |

---

## 🖼️ 上传自己的照片

1. **网页内一键上传（推荐）**：点击右上角 **`选择照片`** 或 **`选择文件夹`**，即可实时挂到圣诞树上。
2. **目录预加载**：将照片放入 `images/`，并参考 `images/manifest.example.json` 创建 `images/manifest.json` 列出文件名：
   ```json
   ["photo-01.jpg", "photo-02.jpg", "photo-03.png"]
   ```

---

## 🚀 本地运行

⚠️ **请勿直接双击 `index.html`**。浏览器出于安全策略限制，ES Modules 与摄像头权限必须在 `http://localhost` 或 `https://` 下才能正常工作。

在项目根目录运行任意静态服务器即可：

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

## 🛠️ 技术栈与目录结构

- **[Three.js](https://threejs.org/) 0.160** — WebGL 3D 渲染、InstancedMesh 粒子系统、UnrealBloom 辉光后期
- **[MediaPipe Tasks Vision](https://developers.google.com/mediapipe) 0.10** — 浏览器端实时手势识别
- **Web Audio API** — 本地实时合成圣诞八音盒背景配乐

```text
index.html          页面入口
css/style.css       鎏金 / 银白双主题与无干扰沉浸模式样式
js/
  main.js           启动流程与渲染主循环
  config.js         双配色主题定义、粒子数、手势阈值与画质分档
  scene.js          场景、灯光、Bloom 后期与鼠标轨道控制
  tree.js           树身装饰物（InstancedMesh）、树顶星、悬浮星尘
  particle.js       粒子在树形 / 星云 / 聚焦三种形态间的平滑过渡
  photos.js         照片上传、相框材质与螺旋排布
  snow.js           飘雪特效
  gestures.js       MediaPipe 手势识别
  music.js          Web Audio API 圣诞八音盒配乐合成器
  capture.js        高清截图导出
  demo.js           自动循环演示模式
  ui.js             中文界面、双主题切换、用户名、配乐与全屏无干扰模式
  utils.js          工具函数与程序化贴图
images/             可选的本地照片预加载目录
```

---

## 🙏 致谢 (Acknowledgements)

本项目站在两位优秀开源作者的肩膀上完成，非常感谢他们的创意与开源贡献：

- 感谢原作者 **[@Timo8848](https://github.com/Timo8848)** 开源的工程化版本：[Timo8848/gesture-Christmas_tree-3d_with_photo](https://github.com/Timo8848/gesture-Christmas_tree-3d_with_photo)
- 感谢上游原作者 **[@electronicminer](https://github.com/electronicminer)** 的最初创意与开源实现：[electronicminer/gesture-Christmas_tree-3d_with_photo](https://github.com/electronicminer/gesture-Christmas_tree-3d_with_photo)

---

## 📄 License

本项目遵循 MIT 协议开源，详见 [LICENSE](LICENSE)。
