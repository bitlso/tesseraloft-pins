async function easysite_edge_function() {
  // Lists every published product of tesseraloft.gumroad.com (newest first).
  // Gumroad is asked at most once every 4 hours, not on every visit: asking on each visit made it
  // refuse everything after the newest 100 (429, for up to 12 hours). The answer is kept in the cache.
  const STORE = "https://tesseraloft.gumroad.com";
  const KEY = "https://www.tesseraloft.com/__store-products-v1";
  const SEED = "https://raw.githubusercontent.com/bitlso/tesseraloft-pins/e076037eb02dc4e922928e40730d17f38bd2c9c0/store-feed/store-seed-2026-12-29.json";
  const SEED_ENDS = Date.UTC(2027, 0, 1);
  const HOUR = 3600000, now = Date.now();
  const get = (path, accept) => fetch(STORE + path, {
    headers: { "User-Agent": "Mozilla/5.0 (tesseraloft.com product list)", "Accept": accept },
    signal: AbortSignal.timeout(8000)
  });
  const answer = (s, note) => ({ count: s.products.length, total: s.total, products: s.products, updated: new Date(s.at).toISOString(), note: note });
  const toItem = (p, info) => ({
    slug: p.url.split("/l/")[1].split("?")[0],
    name: p.name,
    price_cents: info && typeof info.price_cents === "number" ? info.price_cents : (Math.round(parseFloat(String(p.price).replace(/[^0-9.]/g, "")) * 100) || 0),
    currency: "usd",
    pwyw: String(info && info.price ? info.price : p.price).indexOf("+") >= 0,
    thumb: p.thumbnail_url || null
  });

  let cache = null, saved = null;
  try {
    cache = await caches.open("tl-store");
    const hit = await cache.match(KEY);
    if (hit) saved = await hit.json();
  } catch (e) { /* works without the cache */ }
  if (saved && now < saved.next) return answer(saved, "saved copy");
  const save = async (s) => {
    try { if (cache) await cache.put(KEY, new Response(JSON.stringify(s), { headers: { "Content-Type": "application/json" } })); } catch (e) { /* not saved */ }
  };
  // One visitor refreshes; others get the saved copy meanwhile.
  if (saved) await save(Object.assign({}, saved, { next: now + 60000 }));

  let products, total;
  try {
    const res = await get("/landing/embed", "text/html");
    if (!res.ok) throw new Error("storefront " + res.status);
    const h = await res.text();
    const i = h.indexOf("gumroad-data");
    if (i < 0) throw new Error("storefront data not found");
    const a = h.indexOf(">", i) + 1;
    const d = JSON.parse(h.slice(a, h.indexOf("</script>", a)));
    products = (d.products || []).map((p) => toItem(p, null));
    total = d.products_total || products.length;
    if (!products.length) throw new Error("storefront list is empty");
  } catch (e) {
    if (!saved) throw e;
    await save(Object.assign({}, saved, { next: now + HOUR }));
    return answer(saved, "saved copy, storefront not reachable");
  }

  const seen = new Set(products.map((p) => p.slug));
  const add = (p) => { if (!seen.has(p.slug)) { seen.add(p.slug); products.push(p); } };
  let blocked = (saved && saved.blocked) || 0, full = products.length >= total;
  if (!full && now >= blocked) {
    try {
      for (let offset = products.length; offset < total && offset < 2000; offset += 100) {
        const r = await get("/landing/products?offset=" + offset + "&limit=100", "application/json");
        if (!r.ok) {
          if (r.status === 429) blocked = now + Math.max(parseInt(r.headers.get("retry-after"), 10) || 0, 3600) * 1000;
          break;
        }
        const j = await r.json();
        if (!(j.products || []).length) break;
        for (const p of j.products) add(toItem(p, j.prices && j.prices[toItem(p, null).slug]));
      }
    } catch (e) { /* the saved copy fills the gap below */ }
    full = products.length >= total;
  }

  let note = "fresh";
  if (!full) {
    // Gumroad refused the older products: take them from the last full list.
    let older = saved && saved.products;
    if (!older && now < SEED_ENDS) {
      try { older = (await (await fetch(SEED, { signal: AbortSignal.timeout(8000) })).json()).products; } catch (e) { /* no snapshot */ }
    }
    (older || []).forEach(add);
    note = "newest from the store, older ones " + (older ? "from the last full list" : "missing");
  }
  const s = { at: now, next: now + (full ? 4 : 1) * HOUR, blocked: blocked, total: total, products: products };
  await save(s);
  return answer(s, note);
}
