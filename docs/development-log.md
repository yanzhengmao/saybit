# Saybit 开发记录

## 2026-09-05：启动白屏修复

### 问题

- 页面长期停留在“正在打开今日句子”。
- 静态资源和 `sentences.json` 可以请求成功，但渲染链没有完成。
- 旧版 Service Worker 会优先返回旧缓存，导致手机端持续使用旧页面。

### 修复

- 重写 `app/main.js` 启动与渲染流程，保留 `#today` / `#history`、TTS、MediaRecorder、本地收藏、历史记录和 Canvas 壁纸导出能力。
- 增加句库加载失败处理，避免无提示地停留在初始占位页。
- 移除会覆盖页面文案、且已发生编码损坏的旧补丁入口。
- 修复壁纸模板脚本中的编码问题。
- Service Worker 更新为 `saybit-static-v28`，联网优先、离线回退缓存。
- 增加旧版 Safari 兼容的文本转义实现。

### 验证与部署

- `node --check app/main.js` 通过。
- `node --check app/service-worker.js` 通过。
- 30 条本地句库 JSON 校验通过。
- `npm run build` 通过。
- 已用真实浏览器验证本地页面和正式域名页面可渲染今日句子。
- 正式地址：<https://one-sentence-english.pages.dev/>
- 缓存穿透验证地址：<https://one-sentence-english.pages.dev/index.html?verify=28#today>

### Git

- `2c03a6e fix: repair Saybit startup rendering and offline cache`
- `9c86c0a chore: ignore local browser diagnostics`
