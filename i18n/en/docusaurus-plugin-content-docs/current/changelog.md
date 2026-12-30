---
sidebar_position: 102
sidebar_label: App Changelog
description: "BeeCount version history and feature release notes. 3.0 introduces self-hosted BeeCount Cloud sync and Web access."
keywords: [BeeCount changelog, BeeCount releases, BeeCount versions]
---

# App Changelog

View the BeeCount App's release history. The self-hosted Cloud uses a separate version series; see the [Cloud Changelog](./cloud-changelog.md).

👉 [GitHub Releases](https://github.com/TNT-Likely/BeeCount/releases)

All version details, release notes, and download links are available on the GitHub Releases page.

## 4.3.2 · 2026-12-30

- **AI provider catalog, per-scenario routing, and background chat continuity.** Built-in major provider presets and official icons, model discovery, per-scenario model routing with thinking controls, and chat generation that keeps running after leaving the screen.
- **Annual report & 3D star map sharing upgrades.** Share previews now zoom edge-to-edge with double-tap fit-width; the in-app 3D annual review shows amounts by default, stamps a centered scannable QR code on the star map, and opens a single dark preview dialog for one-tap save or share.
- **GitHub community honor sync and bug fixes.** Added cross-device sync for GitHub read-only tokens and community honor profiles via BeeCount Cloud, plus fixes for annual report month-start-day refresh, account category stats refresh, missing income badges on dual-default accounts, CSV note line breaks, and shortcut registration under unsupported system locales.

Self-hosted users should upgrade to [Cloud 1.13.1](./cloud-changelog.md) before updating the App. See the [App 4.3.2 Release](https://github.com/TNT-Likely/BeeCount/releases/tag/4.3.2) for full notes and downloads.

## 4.3.1 · 2026-12-27

- **On-device AI in release builds.** Official Android and iOS packages now include the local text, image-understanding, and speech bridges. Open AI Settings to download models and select on-device capabilities.
- **Opt-in downloads with verification.** Model weights are still downloaded only after the user starts a download. Hugging Face and ModelScope sources can be switched, and downloaded files are integrity-checked.

See the [App 4.3.1 Release](https://github.com/TNT-Likely/BeeCount/releases/tag/4.3.1) for full notes and downloads.

## 4.3.0 · 2026-12-27

- **A Year in Orbit offline 3D annual review.** Added four interactive chapters — milestones, weekly galaxy, balance ridge, and four seasons letters — generated from the current ledger’s local annual data.
- **Cross-year invitation and player experience.** Annual reports can invite you after the year ends. Music starts after the first frame is ready, mute choices persist, and the white loading flash is fixed.
- **Accounts, AI, and sync improvements.** Improved account and asset views, widgets, on-device AI, multi-image recording, and pending tasks.

Self-hosted users should upgrade to [Cloud 1.13.0](./cloud-changelog.md) before updating the App. See the [App 4.3.0 Release](https://github.com/TNT-Likely/BeeCount/releases/tag/4.3.0) for full notes and downloads.

## 4.2.0 highlights

- **Record directly in parent categories.** Select a parent when recording, then view its own transactions or totals including subcategories. Sort categories by frequency or most recent use. See [Category Management](./features/category.md).
- **Tags on recurring bills.** Choose tags when editing a rule, and each generated transaction will include them. See [Recurring Bills](./record/recurring.md).
- **CSV export by ledger and date range.** Choose a ledger, a month, or a custom date range before exporting transactions. See [Import & Export](./record/import-export.md).
- **Current credit card statements.** See the amount due, billing period, and breakdown in account details. Choose which cycle includes purchases made on the statement day. See [Account Management](./account/manage.md).
- **APK update reminders.** If you installed the APK directly, you can see update notifications on Home and download the update. Self-hosted users can upgrade to [Cloud 1.12.0](./cloud-changelog.md) before updating the App.

## 4.1.0 highlights

- **Upgraded 4.x AI Ledger Assistant**: resumes conversations per ledger with multi-turn queries, period reviews, inline transaction evidence, and confirm/undo before recording. See [AI Chat](./ai/chat.md).
- **Cloud recurring handoff & moving transactions**: connecting to **BeeCount Cloud 1.11.0+** automatically hands recurring schedules over to Cloud for server-side posting; move transactions between personal ledgers of the same currency via long-press, detail view, batch actions, or AI chat. See [Recurring Bills](./record/recurring.md).
- **Full per-ledger data export**: export a single ledger's transaction CSV, original photo attachments, and `config.yaml` as a structured ZIP archive. See [Import & Export](./record/import-export.md).
- **4.x widgets & daily refinements**: upgraded all 14 home screen widget sizes with live system language and light/dark updates, added 4- or 5-column category layout options when recording, added per-collection skin unlocks and full-screen dynamic preview on iOS, and improved log filtering/full-screen reading and empty-account guidance. See [Home Screen Widgets](./record/widgets.md).
- **App ↔ Cloud version checks & sync fixes**: added version compatibility prompts between App and Cloud and fixed bidirectional edit loss, multi-ledger catch-up, and deleted parent/child category sync. Self-hosted users should upgrade **Cloud to 1.11.0** before updating the App. See [BeeCount Cloud](./cloud-sync/beecount-cloud.md#upgrade).

## 4.0.0 highlights

- **A refreshed interface and interaction system**: Transactions, Record, Insights, Assets and Me share consistent cards, typography and controls, with refinements for light/dark mode, smaller screens and larger text.
- **Smoother recording**: the keypad stays at the bottom, notes can be edited inline, long subcategory names adapt to the grid, and transfer accounts and amounts are entered together. See [Basic Recording](./record/basic.md).
- **Clearer records and statistics**: improved foreign-currency conversions, multiple tags and time labels; redesigned account, category and budget details. The home menu switches between full and compact summaries, while Insights uses tabs for periods and expense/income/balance views. See [Statistics](./features/statistics.md).
- **Consistent themes and feedback**: refined calendar selection, save feedback and smart-entry progress. Page skins connect the background with cards; Aurora and Mountains remain as static skins, alongside both anniversary animations. See [Theme Settings](./personalize/theme.md).

Back up ledgers, settings and attachments before updating, and install over the existing app. Retired static skins fall back to a plain background and the user's previous theme color without changing transaction data.

## 3.9.0 highlights

- 🧾 **Generate transaction receipt images**: long-press a home-page entry, choose whether to include notes, tags, accounts and the ledger, then save or share. See [Transaction Receipt Images](./record/basic.md#transaction-receipt-images).
- 💳 **Credit cards and account reconciliation**: enter debt and overpayments separately, read clearer repayment labels, and view all account transactions together. For self-hosted sync, upgrade **Cloud to 1.8.0 first** for matching Web behavior. See [Account Management](./account/manage.md#current-debt-and-overpayments).

## 3.8.6 highlights

- 📋 **Copy transactions from the home page**: long-press an expense, income or transfer and choose Copy. Amount, category, accounts, notes and tags are prefilled, with the date set to now. Edit and save as an independent new entry. See [Copy Transactions](./record/basic.md#copy-transactions).

## 3.8.4 highlights

- 🖼 **Keep original attachments**: enable Keep Original Attachments in Smart Billing to preserve the dimensions and quality of long screenshots and receipts, while AI recognition uses a separate compressed copy. Attachment import/export previews now show file size and width × height. See [Transaction Attachments](./record/attachment.md#keep-original-attachments).

## 3.8.3 highlights

- 🤖 **AI Assistant reading and follow-ups**: a full-width layout, streaming replies, expandable processing and tool progress, contextual questions under each latest eligible answer, and automatic context summaries for long conversations. See [AI Chat](./ai/chat.md).
- 🧩 **Two new home screen widgets**: Spending Rhythm shows spending activity over the last 30 days; Record Bee Trail uses a honeycomb to show recorded days and the current streak over the last 28 days. Both are available on iOS and Android. See [Home Screen Widgets](./record/widgets.md).

## 3.8.2 highlights

- 🔁 **Record another entry**: double-tap Done on a new expense or income to save it and return straight to category selection for the next entry. See [Basic Recording](./record/basic.md).
- 🧾 **Reconcile account balances**: when changing the current balance, choose a direct correction or create a regular income/expense entry for the difference. Cloud net-worth history requires **BeeCount Cloud 1.6.7**; upgrade Cloud before the app. See [Account Management](./account/manage.md).
- 🗂 **Category empty states**: create a category directly from an empty list or restore the default categories in one tap.

## 3.8.1 highlights

- 🤖 **AI Assistant experience upgrade**: smoother multi-turn conversations, live tool execution progress, more accurate local ledger summaries, and clearer memory, permission, and result feedback.

## 3.7.3 highlights

- 🏷️ **Period filters for tag details**: Tag details now support monthly, yearly, and all-time filters. Statistics and transactions stay in sync with the selected period, and monthly views honor your custom month-start day.

## 3.7.2 highlights

- 💱 **Recurring bills support currencies**: pick a **currency** when creating a recurring bill, and foreign-currency accounts finally become selectable; every generated entry **converts at that day's rate**, so "$10 a month" is never frozen into one fixed base-currency amount, and foreign-currency templates show their ISO code next to the amount in the list. See [Multi-currency](./account/multi-currency.md)
- 🧩 **Medium Quick Add widget redesigned**: the medium card switches from a single row of 5 cells to a **2×4 grid** that fills the card, with **7** category shortcuts instead of 4 — no more half-empty card. See [Home screen widgets](./record/widgets.md)

## 3.7.1 highlights

- 🎂 **Anniversary skins**: marking one year since the first release, two commemorative skins arrive — **Constellation No.1** (ten stars forming a "1", with a glowing bee trailing a comet tail across a milky way, nebula, and shooting stars) and **Birthday Cake** (a cake with a candle shaped like a "1", its flame flickering as sugar sparks drift up). These are also BeeCount's **first animated skins**, and the skin picker now groups skins by series. See [Theme settings](./personalize/theme.md). Selecting them from the web dropdown requires **BeeCount Cloud 1.6.3**
- 🔋 **Skin animation switch**: Personalization gains a **Skin animation** toggle — turn it off and animated skins freeze on a still frame (chosen at the moment the composition is most complete, so the static version looks good on its own) and save power
- 💱 **Smart entry understands currencies**: foreign-currency amounts recognized from voice, photos, text, and auto-capture are **recorded in that currency** instead of always falling back to the base currency. Spoken names, symbols, and English names all map to ISO currencies — and when a symbol is genuinely ambiguous it falls back to the base currency rather than guessing. See [Multi-currency](./account/multi-currency.md)
- 📅 **Jump around the calendar**: tap the month title at the top of the calendar to jump straight to any year and month instead of paging through

## 3.7.0 highlights

- 🧩 **Home screen widgets, fully upgraded**: from a single style to **6 content types × 12 size variants** — overview / net assets / quick add / budget / recent transactions / dashboard, in small / medium / large. The picker shows real previews, every widget taps through to its matching page, and quick-add category buttons open the record screen with the category preselected; dark mode, language, and theme color all follow the app. See [Home screen widgets](./record/widgets.md)

## 3.6.1 highlights

- 🙈 **Hide accounts**: **hide** accounts you no longer use instead of deleting them — hidden accounts leave the account pickers when recording or transferring, while their history and balance **stay intact and still count toward net worth**, and you can restore them anytime. No more deleting an old card or closed wallet just to keep things tidy and losing the history with it. See [Account management](./account/manage.md). Web visibility and "hidden state surviving a reinstall" require **BeeCount Cloud 1.6.1**.
- 🔍 **Filter records by category**: quickly narrow transactions by category when searching.
- 📝 **Personalized note-history suggestions**: customize the time range, sort order, and count of the note suggestions shown while recording.

## 3.6.0 highlights

- 💱 **Multi-currency ledgers**: a single ledger can now hold transactions in different currencies — pick a currency when recording, and the ledger's monthly / category / budget stats are **automatically converted to the ledger's base currency at the exchange rate** ("ledger currency" is now the "base currency"). Travel and cross-border spending can live in one ledger and still add up; each entry keeps the original amount you actually paid, and the converted snapshot is taken at record time and then fixed. See [Multi-currency](./account/multi-currency.md). The same on web requires **BeeCount Cloud 1.6.0**.
- 🚩 **Refreshed currency picker**: shows country flags and live rates against the base currency, with common currencies pinned to the top; the converted base-currency amount previews live under the amount while recording.

## 3.5.5 highlights

- 🎙 **"Hold to talk" for voice bookkeeping**: a new WeChat-style trigger mode — hold to record, release to recognize, so longer entries are never cut off; switch it in Settings → Smart Billing. See [Voice Recording](./ai/voice.md).
- ⏱ **Adjustable pause detection**: in auto-detect mode the pause threshold is relaxed from a fixed 0.8s to a default of 1.5s and is now adjustable (0.5–4s), so a natural mid-sentence pause no longer ends recognition early; both the trigger mode and pause duration sync across devices.

## 3.5.2 highlights

- 🏷 **Switchable note display**: the transaction list adds a "Note display" option — "Category first" (category name + note in small text, the default) or "Note first" (show the note when present); prefer the classic style? Switch back in Settings → Appearance. The same on web requires **BeeCount Cloud 1.5.2**.
- 💱 **Many more currencies**: supported currencies expanded from 45 to **151**, covering the full set of international currencies (added Kenyan Shilling (KES), Central/West African CFA Franc (XAF/XOF), and more across Africa, the Middle East, and Latin America). See [Multi-currency](./account/multi-currency.md). The same expansion on web requires **BeeCount Cloud 1.5.2**.
- ☁️ **Cloud sync page guide**: the sync page adds a collapsible explainer — how incremental vs full sync works, why it sometimes stalls (full upload/download has no resume), and how to check the Log Center when something goes wrong — to cut down on "why won't it sync?" confusion.

## 3.5.1 highlights

- 🚩 **Transaction flags**: each transaction has two independent toggles — Exclude from Income/Expense and Exclude from Budget. Keep reimbursements from inflating your stats and one-off costs from throwing off your budget; flags **do not affect account balance or net worth** — the record stays, it just doesn't count toward stats/budget. See [Transaction flags](./record/flags.md). Self-hosted users need to upgrade **BeeCount Cloud to 1.5.1** (server-side filtering of income/expense and budget by flag; local stats are unaffected).
- 🤖 **More accurate and stable AI recognition**: non-receipt images are no longer misrecognized as transactions; relaxed vision/voice timeouts make large images and files less likely to time out.
- 🔁 Fixed an issue where "daily" recurring transactions could not be generated.
- 🖼 Clearer prompt when an image is recognized as not being a receipt.
- 📲 Fixed an issue where, on some devices, opening the entry screen from a browser or shortcut occasionally did nothing.

## 3.5.0 highlights

- 💱 **Multi-currency**: set a base currency, maintain exchange rates per currency, and have the asset page convert accounts into the base currency for one unified summary (single-currency setups are unchanged). See [Multi-currency](./account/multi-currency.md). Self-hosted users need to upgrade **BeeCount Cloud to 1.5.0** (base-currency sync / manual rates / rate proxy are provided by the server).
- 📈 **Net worth over time**: a net worth trend chart on the asset page — switch between Trend and Composition with one tap; the full-screen page supports 3 / 6 / 12 month and all-time ranges × net worth / total assets / total liabilities. Net worth, composition, and trend are all converted to the base currency, and shared ledgers you joined as a member are always excluded. See [Net worth over time](./account/net-worth-trend.md).
- 🎨 **4 new header skins**; Android 13+ **dynamic themed icon** (follows the system color).
- 🔘 A visible action entry in the bottom-right of each ledger card (equivalent to the long-press menu — budget management and friends are no longer hard to find).
- 📖 "Help" now opens the documentation center in an embedded WebView.

## 3.4.0 highlights

- 📅 **Month Start Day**: each ledger can define when "this month" begins (1-28) — great for payday budgeters and credit-card statement cycles. Home, statistics, budgets, annual reports, widgets, AI — the entire pipeline follows your accounting period, synced across devices. See the [docs](./account/month-start-day.md). Self-hosted users need to upgrade **BeeCount Cloud to 1.4.0** (web is on the same cycle; the upgrade also auto-fixes a historical under-count in web account statistics).
- 🍎 **iOS 27 compatibility**: the Shortcuts auto-recording flow no longer gets interrupted by missing notification permission — bookkeeping works even without granting notifications.

## 3.3.0 highlights

- 🎨 **Skins**: decorative header artwork on the home screen follows your theme color — built-in gradient / scene / geometric styles, works in both light and dark mode, syncs across devices, with config import/export.
- ➕ **Keypad arithmetic**: the amount keypad now supports + − × ÷ — long-press or double-tap to switch; handy for splitting bills or merging receipts right on the keypad.
- 👤 **Custom nickname**: edit your display name from the avatar entry on the "Me" page, paired with a time-of-day greeting.

## 3.2.4 / 3.2.5 highlights

- 🤖 AI recording compatibility: string amounts, Chinese-formatted dates, and inference-model parameter quirks all handled; auto-tagging now respects the "auto-tag" toggle.
- 🗂 Categories support the same name for expense and income; the transaction list always shows the category name.
- 💳 Account & asset management overhaul: edit page redesigned, credit-card display aligned (web updated to match; asset page isolates by currency).
- 🔁 Recurring transactions no longer allow selecting a past start date, preventing retroactive dirty data.

## 3.2.1 highlights

- 📦 **Android APK shrunk by 77%** (70.2 MB → 16 MB): removed OCR, split per ABI (arm64 main / armv7 compat / x86_64 emulator / universal fallback), deleted tflite dead code
- 🤖 **OCR replaced by AI vision**: dropped `google_mlkit_text_recognition`, all image billing flows (UI, Android screenshot listener, iOS auto-billing) now use GLM-4V class LLM vision; clear fallback messages when AI is not configured
- ⚡ **Sync performance**: pulling 10k records via WebDAV/Supabase from a few minutes to seconds; CSV import with tags from tens of minutes to seconds
- 🛡 **Sync stability**: full-page rollback + cursor only advances after apply, e2e test infra with 32 cases, UI ↔ SyncEngine decoupled via SyncEvent stream — no more home flicker
- 🎯 **Default ledger optional**: welcome page adds a "Create default ledger" checkbox; the home pill becomes "+ New Ledger" when no ledger exists, tapping opens the ledger creator directly
- 🧭 **Menu reorg**: budget management moved to "Ledger Management → long press a ledger" (per-ledger budgeting); app lock moved into "Personalization" (low-frequency feature folded into app preferences); "Appearance" renamed to "Personalization"

## 3.2.0 highlights

- 🤝 **Shared ledgers**: collaborative bookkeeping across users. Owner invites Editors to a shared ledger; categories/accounts/tags are fanned out via server WebSocket to every member
- 🌐 Domain migrated to `beejz.com` family
- 🔧 **User-global resources**: custom categories/accounts/tags + custom icons sync per `user_id` and are shared across ledgers
- 📦 `sync_engine` split into parts: realtime / apply / serialization / attachments / resolvers / status
- 🤖 MCP tool kit + TestFlight channel
- 📱 Store compliance: iOS app name localized, OpenAI mentions removed, Google Play permissions stripped (READ_MEDIA_*)

## 3.0.0 highlights

- 🆕 [**BeeCount Cloud**](./cloud-sync/beecount-cloud) — self-hosted sync server
- 🌐 Web UI bundled in the Docker image, PWA installable
- 🔄 Realtime multi-device sync: phone + Web + tablet within seconds
- 👥 Multi-user isolation: one server hosts many accounts with separate data
