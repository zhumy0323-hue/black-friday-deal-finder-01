// Rendering for DealHound: turns deals into cards and detail pages. Every card
// shows what a shopper needs to act — product, store, sale price, usual price,
// discount, the store link, when the price was checked, where it was read, and an
// honest verdict on whether it is really a deal. Nothing here fetches anything:
// all of it is the data in data.js, rendered in the browser.

import { discountPct, dollarsSaved, money, moneyWhole } from "./filters.js";

function esc(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
    timeZoneName: "short",
  });
}

export function verdictBadge(verdict) {
  return `<span class="verdict verdict-${esc(verdict.level)}">${esc(verdict.label)}</span>`;
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  const also = deal.alsoAt
    ? `<p class="also">Also at ${esc(deal.alsoAt.store)} for ${money(deal.alsoAt.price)} — <a href="${esc(deal.alsoAt.url)}" target="_blank" rel="noopener">check ${esc(deal.alsoAt.store)}</a></p>`
    : "";
  return `<article class="card" data-id="${esc(deal.id)}">
    <div class="card-top">
      <span class="store">${esc(deal.store)}</span>
      <span class="category">${esc(deal.category)}</span>
      ${verdictBadge(deal.verdict)}
    </div>
    <h3><a href="#/deal/${esc(deal.id)}">${esc(deal.title)}</a></h3>
    <p class="blurb">${esc(deal.blurb)}</p>
    <p class="prices"><span class="price">${money(deal.price)}</span>
      <span class="was">${money(deal.was)}</span>
      <span class="off">−${pct}% · save ${moneyWhole(dollarsSaved(deal))}</span></p>
    <p class="why">${esc(deal.verdict.why)}</p>
    ${also}
    <p class="meta">Checked ${checkedLabel(deal.checked)} · ${esc(deal.source)}</p>
    <p class="actions">
      <a class="buy" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
      <a class="details" href="#/deal/${esc(deal.id)}">Details →</a>
    </p>
  </article>`;
}

export function dealDetail(deal) {
  const pct = discountPct(deal);
  const also = deal.alsoAt
    ? `<section class="compare"><h2>Same product, another store</h2>
       <p>${esc(deal.alsoAt.store)} has it for ${money(deal.alsoAt.price)} — ${deal.alsoAt.price <= deal.price ? "the same price or a touch less" : "a touch more"} than this ${money(deal.price)} listing.
       <a href="${esc(deal.alsoAt.url)}" target="_blank" rel="noopener">Check ${esc(deal.alsoAt.store)} ↗</a></p></section>`
    : "";
  return `<article class="detail">
    <p class="back"><a href="#/">← All deals</a></p>
    <div class="card-top">
      <span class="store">${esc(deal.store)}</span>
      <span class="category">${esc(deal.category)}</span>
      ${verdictBadge(deal.verdict)}
    </div>
    <h2>${esc(deal.title)}</h2>
    <p class="blurb">${esc(deal.blurb)}</p>
    <dl class="pricebox">
      <div><dt>Sale price</dt><dd class="price big">${money(deal.price)}</dd></div>
      <div><dt>Usual price</dt><dd class="was big">${money(deal.was)}</dd></div>
      <div><dt>Discount</dt><dd class="off big">−${pct}%</dd></div>
      <div><dt>You save</dt><dd class="off big">${money(dollarsSaved(deal))}</dd></div>
    </dl>
    <section class="verdict-box verdict-${esc(deal.verdict.level)}">
      <h2>Is it really a deal? ${esc(deal.verdict.label)}</h2>
      <p>${esc(deal.verdict.why)}</p>
    </section>
    ${also}
    <section class="provenance">
      <h2>Where this price was read</h2>
      <p>Checked ${checkedLabel(deal.checked)}. Source: ${esc(deal.source)}.
      The link below goes to the store's own search for this exact product — open it to
      confirm the price before you buy, because Black Friday prices move fast.</p>
      <p><a class="buy" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a></p>
    </section>
  </article>`;
}

export function emptyState() {
  return `<p class="empty">No deals match those filters. Loosen the discount, pick another
    store or category, or clear the search — every deal on this board is still here.</p>`;
}
