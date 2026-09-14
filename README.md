# Saybit

面向中国成年英语学习者的产品探索项目。

## 当前阶段

线上版本与当前工作区均为 v49，已于 2026-09-14 部署翻译语义校验、限流和 Android API 访问修复。MVP 聚焦“场景沟通目标 + 有梗表达”，首个场景为羽毛球 7 天课程。

- 开口训练：理解提问、学习回答、双角色对话、替换练习、随机开口自测，分五步展示。
- 嘴强加餐：每天两句轻松吐槽、两句自信开麦，可独立播放及收藏。
- 场景词库：当天相关词汇和表达，支持发音与单词收藏。
- 学习历史：按场景整理，记录首次完成和最近练习，并提供已开放课程补学入口。
- 收藏夹：按场景分目录，分别保存句子和单词；“回到原课”会返回句子出现的训练步骤并定位高亮。
- 我的表达：在三档回答后输入中文，通过 Cloudflare Workers AI 生成自然英文；同一问题可保存多条并独立播放、修改、删除及收藏。
- 换一种说法：个人表达可继续生成“自然、更礼貌、更嘴强”版本；当前验证期全部免费开放。

进度按自然日期开放，第 8 天起循环复习。完成记录表示用户自报完成，不代表系统自动评定掌握。当前没有账号、支付、云同步或 AI 评分；“我的表达”只做用户主动触发的上下文翻译。系统音色的数量、音质和联网要求由设备及浏览器决定。

## 本地预览

进入项目应用目录后启动静态服务器：

```bash
npm run serve
```

然后访问 `http://localhost:5173`。

静态服务器不能运行翻译接口。测试真实翻译需要登录 Cloudflare，并运行：

```bash
npm run dev:ai
```

## MVP 原则

- 系统给出当天的沟通目标，允许复习和补学已开放课程。
- 用好友之间有边界的幽默互怼吸引用户开口，不把内容做成孤立的单词表。
- 首个场景按 7 天推进；每天三组问答、六句对话、五个相关词汇和四句趣味加餐。
- 不做课程列表、背单词、排行榜、社区和复杂计划。
- 免费用户每天完成一次完整练习。
- 付费方向优先围绕更多场景、更多语气和长期个性化记忆，不锁住基础学习。

## 文档

- [当前进度与开发记录](docs/development-log.md)
- [产品定位与设计规则](docs/competitive-research.md)
- [Android 封闭测试计划](docs/android-closed-test-plan.md)
- [iPhone Safari PWA 内测指南](docs/ios-pwa-test-guide.md)

以上文档只维护当前有效状态；废弃方案仅保留一句话说明。事实冲突时，以当前代码、README 和开发记录中的当前版本为准。

## Android 封闭测试打包

当前项目已经接入 Capacitor，并生成了 `android/` 工程。

本机还需要安装：

- Android Studio
- Android SDK
- JDK，推荐使用 Android Studio 自带 JBR

安装完成后运行：

```bash
npm run android:sync
npm run android:open
```

在 Android Studio 中完成 Gradle Sync 后，可以先运行 Debug 包。准备上传 Google Play 封闭测试时，在 Android Studio 中执行：

```text
Build > Generate Signed App Bundle / APK > Android App Bundle
```

生成 `.aab` 后上传到 Google Play Console 的封闭测试轨道。

## Cloudflare Pages 部署

当前部署地址：

```text
https://18a5a916.one-sentence-english.pages.dev
```

项目默认地址：

```text
https://one-sentence-english.pages.dev
```

生成静态产物：

```bash
npm run build
```

部署到 Cloudflare Pages：

```bash
npx wrangler pages deploy dist --project-name one-sentence-english
```

首次部署会要求登录 Cloudflare 账号。

## 检查与实现说明

在项目根目录运行（Windows PowerShell 使用 `npm.cmd`）：

```bash
node scripts/check-regressions.cjs
npm run check
npm run build
npm run check:production
```

`app/main.js` 实现页面与交互；`app/sentences.json` 保留基础场景内容；`app/course-alignment.js` 提供目标问答和词汇，启动时对齐到当前课程。`dist/` 是构建产物。

课程内容目前随应用打包，不使用 D1 内容源；`functions/api/translate-answer.js` 先用专用翻译模型 `@cf/meta/m2m100-1.2b` 生成完整直译，再用支持普通话的 `@cf/aisingapore/gemma-sea-lion-v4-27b-it` 结合场景润色。润色结果会校验语义分句数量、开头同意或拒绝、残句、关键词覆盖、长度及中英混合；不合格时返回已校验的完整直译。翻译接口按 Cloudflare 提供的来源 IP 每分钟最多请求 10 次，浏览器 Client ID 仅在本地开发等没有来源 IP 的环境中兜底；当前仍是实例内突发保护，生产级跨实例防滥用还需要 Cloudflare WAF 限流。Android 容器会请求正式 HTTPS API，接口仅对受信任的 Capacitor 本地来源开放跨域。Service Worker 缓存版本为 v49，并排除 `/api/` 和跨域请求。录音仅在会话内存中保存，学习和收藏数据保存在当前站点的本地存储中。

回归检查覆盖模拟状态下的课程对齐、翻译、导航、音色选择、收藏迁移、存储异常、分页、录音停止及完成去重；手机录音、实际音色、离线升级还需要真机测试。当前尚无 iOS 工程或 TestFlight 构建。
