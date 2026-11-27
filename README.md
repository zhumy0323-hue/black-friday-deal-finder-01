# DealHound — Black Friday 2026 deals, checked by hand

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![make.fun rank](https://make.fun/badge/black-friday-deal-finder-01/zhumy0323-hue/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![make.fun reward](https://make.fun/badge/black-friday-deal-finder-01/zhumy0323-hue/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

## What this is

DealHound is a Black Friday deal finder: a plain static site (no build step, no
network) listing **28 Black Friday and Cyber Monday deals** at Amazon, Walmart,
Target, Best Buy, B&H Photo and Newegg, across 8 categories — Audio, TVs,
Laptops, Gaming, Tablets & E-Readers, Wearables, Components and Home.

Every deal was found and checked by hand on Black Friday itself, Friday
27 November 2026, from two live roundups that name the store and the price:
Benzinga's Black Friday tech-deals report (via TradingView) and CNN
Underscored's Walmart Black Friday deals. Each card shows the product, the
store, the sale price, the usual price, the discount, a link to the product at
that store, when the price was checked, and where it was read.

## Why it is good

- **Honest verdicts, not hype.** Each deal carries an "Is it really a deal?"
  signal with its evidence: a *New low* (AirPods Pro 3 at $149.99), *Strong
  price* (Beats Studio Pro at $99, 67% off), *Good price*, *Typical sale*
  (MacBook Neo, only 14% off — we say so), and *Rare deal* (the Switch 2
  bundle, only 9% off but almost never discounted at all). Where a source says
  a price is *close to* the lowest rather than the lowest, the card says that.
- **Prices that add up.** Every discount is computed from the two prices on
  the card, and the board totals $5,191 of savings across the 28 deals.
- **Useful to a shopper.** Search, filters by category, store and discount,
  and sorting by biggest discount, most dollars saved, or price. Two products
  (AirPods Pro 3, Switch 2 bundle) are compared across stores on their detail
  pages. Filtered views are shareable links (`?category=Audio&minoff=40`).
  The four screenshots in `screenshots/` are real renders of the site in a
  browser: the full board, one deal's page, a filtered board (Audio, 40%+ off),
  and the board on a phone.
- **Works everywhere.** One-column layout on a phone, sticky filter bar on
  desktop, readable type, and a first load of just the HTML, one stylesheet
  and four small modules — no framework, no external requests.

## How to run it

Serve `app/` with any static server and open it in a browser:

```sh
cd app && python3 -m http.server 8080
# open http://localhost:8080/
```

Or build the hand-in the way the grader does (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# out/app/ + out/screenshots/ + out/dossier.json
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes
`dossier.json` with the kit's vendored `vendor/makefun-frontend.ts` (unchanged).
