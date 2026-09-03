# iPhone Safari PWA 内测指南

> 更新日期：2026-09-03  
> 目标：让 iPhone 用户先像使用 App 一样体验 Saybit，验证每日打开、点击朗读和壁纸导出。

## 1. 使用方式

1. 用 iPhone Safari 打开线上地址。
2. 点击底部分享按钮。
3. 选择“添加到主屏幕”。
4. 回到主屏幕，点击 Saybit 图标打开。

## 2. 当前已支持

- iOS 主屏幕名称：Saybit。
- Apple PWA meta 标签。
- 主屏幕图标。
- 竖屏优先显示。
- 顶部和底部安全区适配。
- iPhone Safari 添加到主屏幕提示。
- 离线缓存。
- 每日一句、点击朗读、壁纸预览和导出。

## 3. 当前限制

- iOS PWA 不能自动替换系统锁屏或桌面壁纸。
- 当前版本不使用语音识别，因此不请求麦克风权限。
- PWA 没有原生 iOS Lock Screen Widget。
- 如果要 TestFlight 或 App Store，需要后续用 Capacitor 打 iOS 工程，并使用 Mac + Xcode。

## 4. 内测观察指标

- 是否愿意把它留在主屏幕。
- 是否每天打开。
- 是否会自然点句子听发音。
- 是否导出壁纸。
- 是否觉得每日一句太少、刚好，还是仍然有负担。
- 是否愿意为更多壁纸、小组件或高质量发音付费。

## 5. 下一步

先部署 PWA 到线上，再让 iPhone 用户通过 Safari 添加到主屏幕。若 7-14 天自测成立，再进入 iOS TestFlight 或 Android 封闭测试。
