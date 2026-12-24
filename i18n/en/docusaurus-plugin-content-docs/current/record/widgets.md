---
sidebar_position: 9
description: "BeeCount home screen widgets: 8 content types in 14 size variants, now including Spending Rhythm and Record Bee Trail. Check your ledger without opening the app, with matching dark mode and theme colors."
keywords: [BeeCount widgets, home screen widget, expense tracker widget, quick add widget]
---

# Home Screen Widgets

**8 content types and 14 size variants** on both iOS and Android.

Pin your books to the home screen — see today's spending, your net worth trend, and what's left of the budget without opening the app. Want to record something? Tap a widget to jump straight into the record screen.

![Home widget lineup](/img/widgets-showcase-en.png)

## 8 types and 14 variants

| Widget | Sizes | Shows | Tap action |
|------|------|------|------|
| Overview | S · M | Today's and this month's expense / income | Small opens transactions; Medium taps left for expense, right for income |
| Net assets | S · M · L | Net worth and 30-day trend; Medium/Large add total assets/liabilities ratio bars, Large adds account balances | Opens the assets overview |
| Quick add | S · M | Frequent categories reference + "Add expense" CTA; Medium shows up to 7 categories and auto-fills the grid | Opens the expense record screen |
| Budget | S · M | Monthly budget ring and remaining amount; Medium adds days left and category budgets / spending share | Opens budget management |
| Recent transactions | M · L | Latest 3 (Medium) or 6 (Large) transactions | Opens the transactions list |
| Dashboard | L | Monthly expense/income + net worth trend + latest 2 transactions + bottom "Add expense" button | Top area opens transactions; bottom button opens expense recording |
| Spending Rhythm | M | Spending heatmap for the last 30 days and a comparison of the latest seven days with the previous seven | Opens statistics |
| Record Bee Trail | S | Recorded-day honeycomb, current streak, and 28-day completion bar | Opens recording to light up today's hex |

## Spending Rhythm and Record Bee Trail

**Spending Rhythm** displays spending across the last 30 calendar days. Darker cells represent higher spending relative to other days in that window. A short label compares the latest seven days with the previous seven as steady, increasing, or decreasing. It describes records, not whether spending is financially healthy.

**Record Bee Trail** focuses on recording habits. Honeycomb cells show which of the last 28 days have records, along with the consecutive recorded days ending today and the percentage of recorded days in the window. If today has no record, the streak is zero; the displayed streak is capped at the 28-day window. It uses transaction dates, so backdated entries affect those dates rather than creating an independent check-in history.

Both widgets use calendar-day records from the current ledger. Their 30/28-day windows do not shift with your custom month-start day. Records marked Exclude from Income/Expense are excluded. Empty windows show an empty state rather than inferred data.

## How to add

**iOS**: long-press an empty spot on the home screen → tap "+" in the top corner (or "Edit → Add Widget") → search "BeeCount" → swipe to pick a style and size → Add.

**Android**: long-press an empty spot on the home screen → choose "Widgets" → find "BeeCount" → press and drag the one you want onto the screen. On Xiaomi HyperOS / MIUI, if BeeCount does not appear on the first tab, tap "All" in the top right and scroll to "Android widgets".

Every widget shows a **real preview with its name** (Simplified Chinese, Traditional Chinese, and English, in both light and dark modes) with a crisp 1dp border so cards stay clearly visible against light wallpapers and white picker sheets. You can also preview all 8 widget types in-app under **Me → Personalization → Home Widgets** (with wallpaper / pure white backdrop toggle).

## Stays in sync with the app

- **Dark mode**: follows the system instantly;
- **Language & theme color**: always match your in-app settings;
- **Ledger scope**: overview, budget, and recent transactions come from your **current ledger** and respect its [custom month start day](../account/month-start-day.md);
- **Auto refresh**: widgets update automatically after recording, switching ledgers, or changing themes.

> 💡 Some Android launchers handle third-party widget sizes differently; if a variant renders oddly, try an adjacent size or the stock launcher.
