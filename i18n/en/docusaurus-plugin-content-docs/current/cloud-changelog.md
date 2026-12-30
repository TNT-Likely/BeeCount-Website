---
sidebar_position: 103
sidebar_label: Cloud Changelog
description: Core BeeCount Cloud releases, Web and sync improvements, and upgrade notes.
keywords: [BeeCount Cloud changelog, self-hosted cloud releases]
---

# Cloud Changelog

Core releases and recent maintenance updates for self-hosted BeeCount Cloud. The App uses a separate version series; see the [App Changelog](./changelog.md).

This page covers core releases from 1.0.0 through 1.13.1. Dates are GitHub Release publication dates in UTC. See [Cloud GitHub Releases](https://github.com/TNT-Likely/BeeCount-Cloud/releases) for all maintenance releases, full release notes, Docker images, and commits.

:::tip Upgrades and compatibility

For features that require both products, upgrade Cloud before the App. Back up your data and review the [deployment and upgrade guide](./cloud-sync/beecount-cloud.md). The MCP URL change in 1.5.3 also requires client configuration updates.

:::

## 1.13.1 · 2026-12-30

- **Major AI provider presets and per-scenario routing.** Added 11 OpenAI-compatible provider presets with official icons, model discovery with capability metadata sync, per-scenario model routing, and thinking mode settings synced with the App, plus an optional `AI_DOMESTIC_ONLY` switch (disabled by default).
- **GitHub community honors and read-only token sync.** Web verifies contributor and supporter status directly from the browser, shows honor rings and badges on avatars, and syncs read-only tokens and community profiles with the App.
- **Web appearance cleanup.** Removed mobile-only skin controls from Web settings while preserving App skin preferences when editing other profile options.

Back up your database, attachments, and configuration before upgrading. The official image is `sunxiao0721/beecount-cloud:1.13.1` and includes migration `0031_github_community` (applied automatically on Docker startup; source deployments should run `alembic upgrade head`). Upgrade Cloud 1.13.1 before App 4.3.2. See the [Cloud 1.13.1 Release](https://github.com/TNT-Likely/BeeCount-Cloud/releases/tag/1.13.1) for full notes.

## 1.13.0 · 2026-12-27

- **Immersive annual report.** The Web app now includes an offline 3D annual review with cross-year invitations, chapter navigation, a first-frame loading cover, and local player music.
- **Four annual chapters.** Milestones, weekly galaxy, balance ridge, and four seasons letters are generated from ledgers the current user can access.
- **Account and sync fixes.** Unified account and ledger views, added recurring-spend details, and fixed category, currency, shared-permission, and sync boundaries.

Back up your database, attachments, and configuration before upgrading. The official image is `sunxiao0721/beecount-cloud:1.13.0`; source deployments should run `alembic upgrade head`. Upgrade Cloud 1.13.0 before App 4.3.0. See the [Cloud 1.13.0 Release](https://github.com/TNT-Likely/BeeCount-Cloud/releases/tag/1.13.0) for full notes.

## 1.12.0 · 2026-12-20

- **Parent categories and category sorting.** Web shows parent-category totals and can filter to transactions recorded directly in a parent. Recording category sorting can sync across devices.
- **Tags on Cloud recurring rules.** Generated transactions include the tags selected in the rule.
- **Current credit card statements.** Web shows the amount due and its breakdown and syncs the statement-day rule set in the App.
- **Web transaction times and fixes.** Transaction times support seconds and follow the display preference. This release also fixes account balance rounding and a static file access issue.

Upgrade to Cloud 1.12.0 before updating to App 4.2.0. Cloud supports App 4.0.0 or later, and App 4.1.1 can continue syncing. The official Docker image applies migration `0028_account_billing_day_rule` on startup. For source deployments, run `alembic upgrade head`.

## 1.11.0 · 2026-11-28

- **Cloud recurring bills across Web, App, and MCP.** All three surfaces share the same recurring rules and execution history. With **App 4.1.0**, Cloud automatically takes over scheduled posting while preserving existing entries across retries and due-date changes.
- **App ↔ Cloud version compatibility checks.** The version endpoint now advertises minimum and recommended App versions, sync requests keep device app versions up to date, clients below the minimum receive a structured upgrade prompt, and Web **Settings → Devices** flags outdated mobile apps.
- **Stronger concurrent sync consistency.** Publishes incremental events in commit order with per-item write receipts, improving multi-device concurrent edits, first-time device restores, shared ledger resources, and attachment references.
- **PostgreSQL fresh-install migration fix.** Resolved the 1.10.1 migration error when initializing an empty PostgreSQL database from scratch.

Upgrade Cloud to 1.11.0 before updating to **App 4.1.0** (App 4.0.x continues syncing normally during the transition). The official Docker image applies migrations `0025`–`0027` automatically on startup; source deployments should run `alembic upgrade head`.

## 1.10.1 · 2026-11-23

- **Category alerts open Data Cleanup.** Admins can select **Go to Data Cleanup** to find affected subcategories. Other members can share the names shown in the alert with an admin. [Category cleanup guide](./maintenance/data-cleanup.md#subcategories-with-a-missing-parent)
- **Backup alerts.** Admins see an alert when an enabled plan's latest run partially succeeds, two consecutive runs fail to complete in full, or a scheduled backup is an hour overdue. Open the run or plan from the alert. A successful retry clears it.
- **Device sync alerts.** When Cloud records three consecutive failures for uploads or downloads on the same device, the account owner can see the device, direction and reason. Each direction clears when it succeeds. [How Web notifications work](./cloud-sync/beecount-cloud.md#web-notifications)

You can keep your current App when upgrading from 1.10.0. The official Docker image applies migration `0024_operational_notices` on startup. For a source installation, run `alembic upgrade head`. [Full release notes](https://github.com/TNT-Likely/BeeCount-Cloud/releases/tag/1.10.1)

## 1.10.0 · 2026-11-23

- **Web notifications.** Open the bell in the top-right corner for account notices. When a parent category is missing, the notice identifies affected subcategories and links to the Categories page.
- **Orphaned subcategory cleanup.** Admins can review subcategories by name and remove entries that are safe to delete. The result syncs to the App. See [Data Cleanup](./maintenance/data-cleanup.md#subcategories-with-a-missing-parent).
- **Web loading fix.** Fixed a connection pool issue that could cause the Web UI to hang and return HTTP 500 when opened or refreshed.
- **Moving transactions between ledgers.** Cloud supports moves between personal ledgers with the same owner and base currency, with attachments and reporting flags preserved. The companion App release provides the controls for moving transactions.

:::tip Upgrading to 1.10.0

You can upgrade Cloud independently and keep syncing with your current App. Back up the database, attachments, and configuration first. The official image applies the migrations on startup. For source deployments, run `alembic upgrade head`.

:::

## 1.9.0 · 2026-10-25

- **Complete MCP capabilities**: 55 tools cover queries, two-account transfers, account/category/tag/budget/ledger management, and shared-ledger access. See the [MCP tool reference](./mcp/intro.md).
- **Import and reconciliation**: preview original CSV, TSV, and XLSX files before approving imports, retain source identities and checkpoints, retry safely, and undo newly imported transactions that have not been edited later.
- **Analysis, receipts, and review**: per-currency balances and net-worth history, period comparisons, receipt/text drafts, review items, and confirmed classification rules. The local original-file adapter forwards attachment/export resources and prompts.
- **Cloud recurring entries**: daily, weekly, monthly, and yearly schedules with time zones, pause, and resume. Historical backfill is opt-in, and individual rule failures are reported independently. See [Import, reconciliation, and recurring entries](./mcp/workflows.md).

:::tip Upgrading to 1.9.0

Back up the database, attachments, and configuration first. The official image applies migration `0021_mcp_workflows` on startup; source deployments must update dependencies and run `alembic upgrade head`. Existing App sync formats, MCP URLs, and PAT configuration remain compatible. Reconnect MCP clients to discover the new tools. Disable Cloud's background recurring scheduler with `MCP_RECURRING_ENABLED=false` if needed, and avoid App and Cloud rules for the same business event.

:::

## 1.8.0 · 2026-10-20

- **Current-ledger receipt gallery**: browse image attachments, filter by year/month, category or keyword, and see all transactions linked to a file without duplicate tiles. See [Web Receipt Gallery](./record/attachment.md#web-receipt-gallery).
- **Shared attachment preview**: switch images, zoom and download from the gallery, transaction lists or details.
- **Accounts and repayments**: corrected balances, asset composition and transfer direction. Accounts display their own currencies; combined totals convert to the base currency.

:::tip Upgrading to 1.8.0

Upgrade Cloud before **App 3.9.0**. This release adds no database migrations. Source deployments must update dependencies to install Pillow; the official Docker image includes it. Keep backups of the database, attachments and configuration before upgrading.

:::

## 1.7.0 · 2026-10-08

- **Web image attachments**: upload, remove and replace images when creating or editing transactions, view originals, and sync with the App. See [Transaction Attachments](./record/attachment.md#web-attachments).
- **MCP receipt uploads**: upload receipts and link them to new or existing transactions. The local adapter accepts file paths and preserves original images. See [Record with Attachments via MCP](./mcp/intro.md#record-with-attachments-via-mcp).
- **Category and transaction flag sync fixes**: fixed missing child categories after a parent rename and loss of Exclude from Income/Expense or Budget flags during full sync.
- **Multi-currency asset fix**: the home page asset breakdown converts balances into the base currency instead of adding different currencies directly.

:::tip Upgrading to 1.7.0

Back up the database and attachments first. The official Docker image automatically repairs category parent links that can be identified reliably. Upgrade Cloud before App **3.8.6** to sync changes to existing attachment order and details.

:::

## 1.6.9 · 2026-10-04

- **MCP recording fixes**: creating, editing, and bulk recording correctly link categories and accounts, with consistent behavior for single and bulk entries.
- **MCP transaction search**: find transactions by notes, categories, accounts, and tags.

## 1.6.8 · 2026-10-04

- **MCP time fix**: corrected transaction timezone offsets.

## 1.6.7 · 2026-09-25

- **Account balance adjustment**: directly adjust a balance or record the difference as a regular transaction. Net-worth history supports the new adjustment rules.

## 1.6.6 · 2026-09-06

- **Duplicate submission prevention**: transaction submission blocks repeated clicks while a request is in progress.

## 1.6.5 · 2026-09-04

- **Hybrid document retrieval**: AI documentation search combines vector and keyword retrieval.

## 1.6.4 · 2026-09-03

- **AI documentation updates**: update the documentation Q&A knowledge base and check whether it is up to date.

## 1.6.3 · 2026-08-13

- **Multi-currency AI recording**: AI recognition can record transactions in their matching currencies.
- **Anniversary themes**: Web settings support anniversary themes and synchronize the theme color for themes with a fixed palette.

## 1.6.2 · 2026-08-02

- **Tencent COS backup fix**: corrected the storage type configuration for Tencent COS cloud backups.

## 1.6.1 · 2026-07-20

- **Hidden accounts**: account visibility synchronizes through the server and is supported on the Web. Historical transactions, balances, and net worth are retained.

## 1.6.0 · 2026-07-12

- **Transaction-level multi-currency**: transactions retain their original currency amounts while ledger statistics convert them into the base currency. Amount edits update the conversion.

## 1.5.3 · 2026-07-04

- **MCP transport upgrade**: switched to Streamable HTTP at the single `/api/v1/mcp` endpoint. Clients must update their URLs; existing PATs remain valid.

:::caution Update MCP client URLs

The old `/api/v1/mcp/sse` and `/api/v1/mcp/messages/` endpoints are no longer available. Configure `/api/v1/mcp` instead; see [MCP setup](./mcp/intro.md).

:::

## 1.5.2 · 2026-06-23

- **151 currencies**: expanded the currency list to ISO 4217 coverage with localized names.
- **Note display preferences**: Web transactions support category-first or note-first display.

## 1.5.1 · 2026-06-19

- **Transaction flags**: exclude a transaction from income/expense totals or budgets with consistent server and Web handling. Flags do not change account balances.

## 1.5.0 · 2026-06-12

- **Base currency and exchange rates**: synchronize the base currency, maintain manual rates, and support an exchange-rate proxy and converted Web views.
- **Net-worth trends**: added net-worth history and asset trend/composition views with totals converted into the base currency.

## 1.4.0 · 2026-06-10

- **Custom month start day**: ledger reporting periods synchronize across statistics, budgets, and the Web.
- **Account statistics fix**: completed transaction-to-account associations and backfilled existing data to correct missing account totals.

## 1.3.0 · 2026-05-20

- **Shared ledgers**: owners can invite editors to collaborate.
- **Cleanup and deletion fixes**: keep active avatars out of the cleanup list and fix stalled data deletions.

## 1.2.0 · 2026-05-13

- **MCP and PATs**: AI clients can query, create, and edit ledger data, with MCP call history available in Web settings.
- **Attachment viewing**: Web transaction details support attachment thumbnails and full-image previews.

## 1.1.0 · 2026-05-07

- **Web workspace improvements**: added calendar and annual-report views, batch deletion/export, and CSV/TSV/Excel imports with field mapping and previews.
- **AI recording and documentation answers**: added image/text recording, AI provider settings, and documentation retrieval.
- **Security and backup**: introduced 2FA/TOTP and rclone-based cloud backup and restore.

## 1.0.0 · 2026-04-19

- **Stable self-hosted Cloud release**: a Docker image bundles the sync service and Web console, with bidirectional App/Web synchronization, isolated user data, and shared preferences.
