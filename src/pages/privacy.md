---
title: 隐私政策
description: 蜜蜂记账隐私政策
---

# 蜜蜂记账隐私政策

**最后更新时间**：2026-12-23

## 简要说明

- 蜜蜂记账**不收集**你的账本数据与个人信息：无需注册账号，不含广告、统计或崩溃上报 SDK，也不上报你的使用行为。
- 账本数据默认只保存在你的设备；开启云同步后，只会发送到你自己配置的服务器。
- 为提供基础功能，App 会发起少量默认功能性联网请求（检查新版本、发现社区问卷、更新汇率、显示 GitHub Star 数），均不包含账本内容或设备追踪标识（详见第 3 节）。
- AI 功能**默认关闭**，仅在你显式同意并自行配置 API Key 后，相关数据才会发送给你选择的第三方 AI 服务商。

## 1. 信息收集

蜜蜂记账采用隐私优先设计：无需注册账号、无服务器端账本数据收集、无使用行为分析或崩溃上报、无广告 SDK、无第三方追踪。

App 不会向任何服务器发送你的账本内容，也不会向我们发送可识别你本人、设备或安装的追踪标识。

**历史说明**：4.1.1 至 4.2.0 版本曾在拉取社区问卷时附带不含账号、设备或安装标识的每日打开汇总计数；该客户端计数代码现已彻底移除。

## 2. 数据存储

- **本地存储**：所有记账记录保存在你设备上的本地数据库中。
- **云同步（可选）**：若启用，数据仅存储在你自己配置的服务器或个人云空间，我们无法访问。支持的同步方式包括：
  - **BeeCount Cloud（自建）**
  - **Supabase**
  - **WebDAV**
  - **S3 兼容存储**（AWS S3、Cloudflare R2、MinIO 等）
  - **iCloud Drive**（仅 iOS）
- **服务器边界**：我们不运营任何存储你账本数据的服务器；由我们运营的只有官网文档与更新清单（`count.beejz.com`）以及社区问卷服务（`voxpop.beejz.com`），它们都不保存你的账本数据。

## 3. 联网行为

### 3.1 默认发生的功能性请求

| 用途 | 触发与频率 | 接收方 | 请求内容 |
| --- | --- | --- | --- |
| 检查新版本（仅官网 APK 渠道） | 启动与回前台时，6 小时内最多一次 | `count.beejz.com/app-latest.json` | 无业务参数（仅标准 HTTP 请求与 IP） |
| 发现社区问卷（iOS / Android） | 启动与回前台时，3 小时内最多一次 | `voxpop.beejz.com/api/app/polls` | 应用标识（`beecount`）、分发渠道（`appstore` / `googleplay` / `apk` / `ipa`）、界面语言（`zh` / `en`） |
| 更新汇率（仅在使用 2 种及以上币种时） | 24 小时内最多一次 | 你配置的 BeeCount Cloud 服务器；未配置时为 jsDelivr、`currency-api.pages.dev`、`api.frankfurter.dev` | 基准币种代码 |
| 显示 GitHub Star 数 | 启动时，结果本地缓存 1 小时 | `api.github.com` | 默认无业务参数；若你在 App 内主动保存了 GitHub Token，请求会优先携带该 Token 以避免公共 IP 限流 |

上述请求均不包含账本内容、账号或设备追踪标识；任何网络请求都会使接收方按常规方式处理 IP 与请求日志。`count.beejz.com` 与 `voxpop.beejz.com` 托管于 Cloudflare，适用 Cloudflare 隐私政策。

### 3.2 你主动操作后才会发生的请求

- **云同步**：发送到你自己配置的服务器或 Apple iCloud。
- **AI 功能**：见第 5 节。
- **查看帮助文档、隐私政策与更新日志**：在 App 内加载 `count.beejz.com` 网页，站点启用 Cloudflare Web Analytics（无 Cookie 访问统计）。
- **参与社区问卷**：在 App 内加载 `voxpop.beejz.com` 问卷页，使用 Cloudflare Turnstile 人机验证，并以匿名访客 Cookie 与哈希摘要防重复投票。
- **手动检查更新**：访问 GitHub Releases 或你选择的镜像源。
- **GitHub 社区身份核验**：使用你保存的 GitHub Token 访问 GitHub API。
- **点击外部链接（捐赠、AI 邀请等）**：由系统浏览器打开。
- **iOS 应用内购买**：由 Apple 处理，适用 Apple 隐私政策。

## 4. 权限

- **相机**：AI 拍照识别凭证（仅在你使用时）。
- **麦克风**：语音记账（仅在你使用时）。
- **照片 / 存储**：读取你选择的截图、导入或分享账单文件、保存海报图片。
- **网络**：执行第 3 节列出的联网行为。
- **通知 / 精确提醒 / 后台运行与自启动**：记账提醒、周期记账与更新下载通知（可选）。
- **安装应用**：仅 Android，用于安装官网 APK 渠道下载的更新包（仅在你确认更新时）。
- **生物识别**：Face ID / Touch ID / 指纹，用于应用锁（可选），认证仅在设备本地完成。

## 5. AI 功能与第三方服务（可选，默认关闭）

开启 AI 功能并配置服务商后，蜜蜂记账会就你发起的请求，把账单 / 截图图片、语音录音、你输入的文字，以及完成识别 / 分析所需的分类名称、账户名称和相关交易记录，发送给你配置的服务商：

- **智谱 GLM**（默认，`open.bigmodel.cn`，智谱华章运营）—— 适用其隐私政策。
- **你自配的任意第三方 AI 服务商** —— 适用各自隐私政策。

AI **默认关闭，需你自带 API Key**。发送前 App 会以应用内提示点名服务商与所涉数据，并征得你的显式同意。蜜蜂记账自身既不接收也不存储这些数据。

App 可能涉及的第三方服务及其隐私政策归属如下：

- **BeeCount Cloud（自建）**：由你自己部署与运维，适用你自己的隐私与数据管理政策。
- **Supabase**：适用 [Supabase 隐私政策](https://supabase.com/privacy)。
- **WebDAV**：适用你自己或所选服务商服务器的隐私政策。
- **S3 兼容存储**：适用你所选对象存储服务商（如 AWS S3、Cloudflare R2、MinIO 等）的隐私政策。
- **iCloud Drive 与 Apple 应用内购买**：由 Apple 提供与处理，适用 Apple 隐私政策。
- **汇率服务（jsDelivr / Frankfurter）**：未配置 BeeCount Cloud 时用于获取公开汇率（包括 jsDelivr、`currency-api.pages.dev`、`api.frankfurter.dev`），适用各自服务的隐私政策。
- **GitHub**：用于获取仓库 Star 数、手动检查更新及你主动进行的社区身份核验，适用 GitHub 隐私政策。
- **Cloudflare**：托管 `count.beejz.com` 与 `voxpop.beejz.com`（含 Cloudflare Web Analytics 与 Cloudflare Turnstile），适用 Cloudflare 隐私政策。

## 6. 数据安全与开源许可

- **传输加密**：云同步与 AI 请求使用 HTTPS/TLS 加密；为支持局域网自建服务，App 也允许连接你自己配置的 `http://` 地址。
- **本地凭证存储**：你填写的服务器地址、密码、API Key 与 GitHub Token 保存在设备上的应用私有沙箱存储中，未额外使用 Android Keystore 或 iOS Keychain 加密；在开启系统应用自动备份的设备上，应用私有数据可能随操作系统备份机制同步至你本人的云端备份账户。
- **开源可审计与许可协议**：BeeCount 源码公开可审计，采用 **Business Source License (BSL 1.0)** 许可协议（个人使用与学习研究免费，商业使用需授权）：[github.com/TNT-Likely/BeeCount](https://github.com/TNT-Likely/BeeCount)。

## 7. 你的权利

你完全掌控你的数据：可随时导出 CSV / 备份文件、清除本地数据，或卸载应用以删除全部本地数据。

## 8. 联系我们

- GitHub Issues：[github.com/TNT-Likely/BeeCount/issues](https://github.com/TNT-Likely/BeeCount/issues)
- 邮箱：[sunxiaoyes@outlook.com](mailto:sunxiaoyes@outlook.com)
