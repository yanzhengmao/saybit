# Saybit

面向中国成年英语学习者的产品探索项目。

## 当前阶段

已进入极简 MVP 原型阶段：每天一小句地道英语，点一下就听。

## 本地预览

进入项目应用目录后启动静态服务器：

```bash
npm run serve
```

然后访问 `http://localhost:5173`。

### 预览不同日期

- 今天：`http://localhost:5173`
- 明天：`http://localhost:5173?day=1`
- 后天：`http://localhost:5173?day=2`
- 昨天：`http://localhost:5173?day=-1`

## MVP 原则

- 不让用户选择今天学什么，系统直接给出一句。
- 不做课程列表、背单词、排行榜、社区和复杂计划。
- 免费用户每天完成一次完整练习。
- 付费方向优先围绕“每日一句壁纸/桌面小组件/长期个性化记忆”，不锁住基础学习。

## 文档

- [竞品与市场调研](docs/competitive-research.md)
- [Android 封闭测试计划](docs/android-closed-test-plan.md)
- [iPhone Safari PWA 内测指南](docs/ios-pwa-test-guide.md)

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
https://06bf1041.one-sentence-english.pages.dev
```

历史部署地址：

```text
https://8e721355.one-sentence-english.pages.dev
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

## 性能说明

首页使用移动端轻量壁纸图，最大约 111KB。Service worker 只预缓存基础页面资源和默认首屏图，避免首次打开一次性下载全部高清壁纸。
