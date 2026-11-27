// DealHound's wiring: reads the hash route, keeps the filter state, and renders
// the board. Routes: "#/" lists the deals, "#/deal/<id>" shows one deal's page.
// The filter bar lives in index.html; this file fills its options, listens to it,
// and re-renders the grid whenever anything changes.

import { deals, CATEGORIES, CHECKED_AT } from "./data.js";
import {
  applyFilters,
  boardTotals,
  defaultState,
  moneyWhole,
  SORTS,
} from "./filters.js";
import { checkedLabel, dealCard, dealDetail, emptyState } from "./render.js";

const app = document.getElementById("app");
const state = defaultState();
const stores = [...new Set(deals.map((d) => d.store))].sort();

function fillSelect(id, options, allLabel) {
  const el = document.getElementById(id);
  el.innerHTML =
    `<option value="All">${allLabel}</option>` +
    options.map((o) => `<option value="${o}">${o}</option>`).join("");
}

function fillFilters() {
  fillSelect("f-category", CATEGORIES, "All categories");
  fillSelect("f-store", stores, "All stores");
  const sort = document.getElementById("f-sort");
  sort.innerHTML = Object.entries(SORTS)
    .map(([k, v]) => `<option value="${k}">${v.label}</option>`)
    .join("");
  const minOff = document.getElementById("f-minoff");
  minOff.innerHTML = [0, 25, 40, 50]
    .map((n) => `<option value="${n}">${n === 0 ? "Any discount" : n + "% off or more"}</option>`)
    .join("");
}

function statsLine() {
  const t = boardTotals(deals);
  return `<p class="stats"><strong>${t.count} deals</strong> checked ${checkedLabel(CHECKED_AT)} ·
    <strong>${moneyWhole(t.saved)}</strong> total savings if you bought one of each ·
    <strong>${t.newLows} new low${t.newLows === 1 ? "" : "s"}</strong> ·
    <strong>${t.strong} strong prices</strong> · Biggest cut: ${t.best.title} at ${Math.round(((t.best.was - t.best.price) / t.best.was) * 100)}% off</p>`;
}

function renderList() {
  const found = applyFilters(deals, state);
  app.innerHTML = `
    <section class="hero">
      <h1>Black Friday 2026, checked by hand.</h1>
      <p>Every deal below was read at its store or in a deals roundup that names the
      store, on Friday 27 November 2026. Each card shows the price, the usual price,
      the discount, when it was checked — and an honest verdict on whether it is
      really a deal.</p>
      ${statsLine()}
    </section>
    <p class="count" id="count">${found.length} of ${deals.length} deals shown</p>
    <div class="grid">${found.map(dealCard).join("") || emptyState()}</div>`;
}

function renderRoute() {
  const hash = location.hash || "#/";
  const m = hash.match(/^#\/deal\/([\w-]+)$/);
  const bar = document.getElementById("filterbar");
  if (m) {
    const deal = deals.find((d) => d.id === m[1]);
    bar.hidden = true;
    app.innerHTML = deal
      ? dealDetail(deal)
      : `<p class="empty">No deal with that address. <a href="#/">Back to all deals</a>.</p>`;
    window.scrollTo(0, 0);
    return;
  }
  bar.hidden = false;
  renderList();
}

function wireFilters() {
  document.getElementById("f-search").addEventListener("input", (e) => {
    state.q = e.target.value;
    renderList();
  });
  document.getElementById("f-category").addEventListener("change", (e) => {
    state.category = e.target.value;
    renderList();
  });
  document.getElementById("f-store").addEventListener("change", (e) => {
    state.store = e.target.value;
    renderList();
  });
  document.getElementById("f-minoff").addEventListener("change", (e) => {
    state.minOff = Number(e.target.value);
    renderList();
  });
  document.getElementById("f-sort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderList();
  });
  document.getElementById("f-clear").addEventListener("click", () => {
    Object.assign(state, defaultState());
    document.getElementById("f-search").value = "";
    document.getElementById("f-category").value = "All";
    document.getElementById("f-store").value = "All";
    document.getElementById("f-minoff").value = "0";
    document.getElementById("f-sort").value = "discount";
    renderList();
  });
}

function readShareParams() {
  // A filtered view can be shared as a link: ?q=airpods&category=Audio&store=Target
  // &minoff=40&sort=saved. The controls show the shared values, so the screenshot
  // of a filtered board is the site doing what the link says.
  const p = new URLSearchParams(location.search);
  const q = p.get("q");
  if (q) state.q = q;
  const category = p.get("category");
  if (category && (category === "All" || CATEGORIES.includes(category))) state.category = category;
  const store = p.get("store");
  if (store && (store === "All" || stores.includes(store))) state.store = store;
  const minOff = Number(p.get("minoff"));
  if ([0, 25, 40, 50].includes(minOff)) state.minOff = minOff;
  const sort = p.get("sort");
  if (sort && SORTS[sort]) state.sort = sort;
  document.getElementById("f-search").value = state.q;
  document.getElementById("f-category").value = state.category;
  document.getElementById("f-store").value = state.store;
  document.getElementById("f-minoff").value = String(state.minOff);
  document.getElementById("f-sort").value = state.sort;
}

fillFilters();
readShareParams();
wireFilters();
window.addEventListener("hashchange", renderRoute);
renderRoute();
