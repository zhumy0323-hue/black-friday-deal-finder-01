// Filtering and sorting for DealHound: pure functions over the deals list, so the
// board can be searched, sliced by category, store and discount, and ranked by what
// a shopper cares about — the size of the cut, the dollars saved, or the price.

export function discountPct(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function dollarsSaved(deal) {
  return Math.max(0, +(deal.was - deal.price).toFixed(2));
}

export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function moneyWhole(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

export const SORTS = {
  discount: { label: "Biggest discount first", key: "discount" },
  saved: { label: "Most dollars saved first", key: "saved" },
  priceAsc: { label: "Lowest price first", key: "priceAsc" },
  priceDesc: { label: "Highest price first", key: "priceDesc" },
};

export function defaultState() {
  return { q: "", category: "All", store: "All", minOff: 0, sort: "discount" };
}

export function applyFilters(allDeals, state) {
  const q = state.q.trim().toLowerCase();
  let out = allDeals.filter((d) => {
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountPct(d) < state.minOff) return false;
    if (q) {
      const hay = (d.title + " " + d.store + " " + d.category + " " + d.blurb).toLowerCase();
      if (!q.split(/\s+/).every((word) => hay.includes(word))) return false;
    }
    return true;
  });
  const by = {
    discount: (a, b) => discountPct(b) - discountPct(a) || dollarsSaved(b) - dollarsSaved(a),
    saved: (a, b) => dollarsSaved(b) - dollarsSaved(a) || discountPct(b) - discountPct(a),
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
  }[state.sort] || ((a, b) => 0);
  return [...out].sort(by);
}

export function boardTotals(allDeals) {
  const saved = allDeals.reduce((sum, d) => sum + dollarsSaved(d), 0);
  const newLows = allDeals.filter((d) => d.verdict.level === "new-low").length;
  const strong = allDeals.filter((d) => d.verdict.level === "strong").length;
  const best = [...allDeals].sort((a, b) => discountPct(b) - discountPct(a))[0];
  return { count: allDeals.length, saved, newLows, strong, best };
}
