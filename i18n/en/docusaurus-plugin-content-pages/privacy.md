---
title: Privacy Policy
description: BeeCount Privacy Policy
---

# BeeCount Privacy Policy

**Last updated**: 2026-12-23

## Summary

- BeeCount does **not** collect your bookkeeping data or personal information: no account registration is required, no advertising, analytics, or crash-reporting SDKs are included, and your usage behavior is not reported.
- By default, your bookkeeping data stays only on your device; if you enable cloud sync, it is sent only to the server you configure yourself.
- To provide basic functionality, the app makes a small number of default functional network requests (checking for updates, discovering community polls, updating exchange rates, and displaying the GitHub star count). None of these requests contain bookkeeping content or device tracking identifiers (see Section 3).
- AI features are **off by default**; relevant data is sent to the third-party AI provider you choose only after you explicitly consent and configure your own API key.

## 1. Information We Collect

BeeCount is privacy-first by design: no account registration, no server-side collection of bookkeeping data, no usage analytics or crash reporting, no advertising SDKs, and no third-party tracking.

The app does not send your bookkeeping content to any server, nor does it send us any tracking identifier that can identify you, your device, or your installation.

**Historical note**: Versions 4.1.1 through 4.2.0 included a daily app-open aggregate count when fetching community polls, without any account, device, or installation identifiers. That client-side counting code has now been completely removed.

## 2. Data Storage

- **Local storage**: All bookkeeping records are stored in a local database on your device.
- **Cloud sync (optional)**: If enabled, your data is stored only on the server or personal cloud storage you configure, which we cannot access. Supported sync backends include:
  - **BeeCount Cloud (self-hosted)**
  - **Supabase**
  - **WebDAV**
  - **S3-compatible storage** (AWS S3, Cloudflare R2, MinIO, etc.)
  - **iCloud Drive** (iOS only)
- **Server boundary**: We do not operate any server that stores your bookkeeping data. The only services we operate are the official website/documentation and update manifest (`count.beejz.com`) and the community poll service (`voxpop.beejz.com`), neither of which stores your bookkeeping data.

## 3. Network Activity

### 3.1 Default Functional Requests

| Purpose | Trigger & Frequency | Recipient | Request Content |
| --- | --- | --- | --- |
| Check for updates (official website APK channel only) | On launch and return to foreground, at most once every 6 hours | `count.beejz.com/app-latest.json` | No business parameters (standard HTTP request and IP address only) |
| Discover community polls (iOS / Android) | On launch and return to foreground, at most once every 3 hours | `voxpop.beejz.com/api/app/polls` | App identifier (`beecount`), distribution channel (`appstore` / `googleplay` / `apk` / `ipa`), UI language (`zh` / `en`) |
| Update exchange rates (only when using 2 or more currencies) | At most once every 24 hours | Your configured BeeCount Cloud server; otherwise jsDelivr, `currency-api.pages.dev`, `api.frankfurter.dev` | Base currency code |
| Display GitHub star count | On launch, cached locally for 1 hour | `api.github.com` | No business parameters by default; if you have voluntarily saved a GitHub Token in the app, the request preferentially includes that token to avoid public IP rate limits |

None of the requests above contain bookkeeping content, account details, or device tracking identifiers. As with any network request, recipients handle IP addresses and request logs in their standard manner. `count.beejz.com` and `voxpop.beejz.com` are hosted on Cloudflare and are subject to Cloudflare's privacy policy.

### 3.2 Requests Triggered Only by Your Explicit Actions

- **Cloud sync**: Sent to the server you configure or Apple iCloud.
- **AI features**: See Section 5.
- **Viewing help documentation, privacy policy, and changelogs**: Loads `count.beejz.com` pages in-app; the site uses Cloudflare Web Analytics (cookie-free traffic analytics).
- **Participating in community polls**: Loads `voxpop.beejz.com` poll pages in-app, which use Cloudflare Turnstile bot protection along with an anonymous visitor cookie and hash digest to prevent duplicate votes.
- **Manually checking for updates**: Accesses GitHub Releases or the mirror source you select.
- **GitHub community identity verification**: Uses the GitHub Token you saved to access the GitHub API.
- **Opening external links (donations, AI referrals, etc.)**: Opened in your system browser.
- **iOS in-app purchases**: Processed by Apple and subject to Apple's privacy policy.

## 4. Permissions

- **Camera**: AI receipt photo recognition (only when you use it).
- **Microphone**: Voice bookkeeping (only when you use it).
- **Photos / Storage**: Reading screenshots you select, importing or sharing bill files, and saving poster images.
- **Network**: Performing the network activities listed in Section 3.
- **Notifications / Exact Alarms / Background Execution & Auto-Start**: Bookkeeping reminders, recurring transactions, and update download notifications (optional).
- **Install Apps**: Android only, to install update packages downloaded from the official website APK channel (only when you confirm an update).
- **Biometrics**: Face ID / Touch ID / fingerprint for app lock (optional); authentication is performed strictly on-device.

## 5. AI Features & Third-Party Services (Optional, Off by Default)

When you enable AI features and configure a provider, BeeCount sends — for the request you initiate — receipt/screenshot images, voice recordings, text you type, and the category names, account names, and transaction records needed to complete recognition or analysis to the provider you configured:

- **Zhipu GLM** (default, `open.bigmodel.cn`, operated by Zhipu) — subject to Zhipu's privacy policy.
- **Any other third-party AI service you configure** — subject to that provider's privacy policy.

AI is **off by default and requires your own API key**. Before any data is sent, the app shows an in-app notice naming the provider and the data involved and asks for your explicit consent. BeeCount itself neither receives nor stores this data.

Other third-party services that may be involved and their governing privacy policies:

- **BeeCount Cloud (self-hosted)**: deployed and operated by you, subject to your own privacy and data management policies.
- **Supabase**: subject to the [Supabase Privacy Policy](https://supabase.com/privacy).
- **WebDAV**: subject to the privacy policy of your own server or chosen provider.
- **S3-compatible storage**: subject to the privacy policy of the object storage provider you choose (such as AWS S3, Cloudflare R2, MinIO, etc.).
- **iCloud Drive & Apple In-App Purchases**: provided and processed by Apple, subject to Apple's privacy policy.
- **Exchange rate services (jsDelivr / Frankfurter)**: used to fetch public exchange rates when BeeCount Cloud is not configured (including jsDelivr, `currency-api.pages.dev`, and `api.frankfurter.dev`), subject to each service's privacy policy.
- **GitHub**: used to fetch the repository star count, manually check for updates, and perform optional community identity verification, subject to GitHub's privacy policy.
- **Cloudflare**: hosts `count.beejz.com` and `voxpop.beejz.com` (including Cloudflare Web Analytics and Cloudflare Turnstile), subject to Cloudflare's privacy policy.

## 6. Data Security & Open Source

- **Encryption in transit**: Cloud sync and AI requests use HTTPS/TLS encryption. To support self-hosted services on local networks, the app also allows connecting to `http://` addresses that you configure yourself.
- **Local credential storage**: Server addresses, passwords, API keys, and GitHub tokens you enter are stored in the app's private sandbox storage on your device without additional Android Keystore or iOS Keychain encryption. On devices with OS-level automatic app backup enabled, private app data may be synced to your own cloud backup account by the operating system.
- **Auditable source code & license**: BeeCount's source code is publicly auditable under the **Business Source License (BSL 1.0)** (free for personal use and study/research; commercial use requires authorization): [github.com/TNT-Likely/BeeCount](https://github.com/TNT-Likely/BeeCount).

## 7. Your Rights

You are fully in control of your data: you can export CSV or backup files, clear local data, or uninstall the app to delete all local data at any time.

## 8. Contact

- GitHub Issues: [github.com/TNT-Likely/BeeCount/issues](https://github.com/TNT-Likely/BeeCount/issues)
- Email: [sunxiaoyes@outlook.com](mailto:sunxiaoyes@outlook.com)
