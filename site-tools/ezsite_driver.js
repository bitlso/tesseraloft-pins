window.TL_SHELF_NO_AUTORUN = 1;
/* tesseraloft.com collection pages: keep the product cards in step with the Gumroad store.
   Reads the live list from the site's "store-products" edge function on every visit:
   - updates each card's name and price,
   - hides cards of products no longer for sale (only when the full list came back),
   - adds newly published products that belong on this page under "New in this collection".
   The static HTML stays as the crawlable fallback. Written 22 Dec 2026. */
(function () {
  var EP = "https://usapi.hottask.com/autodev/functions/run/vbmcu314cxsa/xco490nduzqp";
  // Card links that use another address for the same product
  var ALIAS = { vmmdgo: "teacher-planner-printable", jkslgn: "free-valentine-color-by-number", ewvdqj: "valentine-math-color-by-number" };
  // Every product placed on a collection page on 22 Dec 2026 (store slugs). Anything newer is "new".
  var KNOWN = "agtfgs ahnny ajefq aljvbi apboli apxmos asanww ayzfc bavqs bbhoqo bffdp blpmin btlsrzo cadbof cbopb chwvhb cpoioo cufixk cufnh cwskp dqzlxt drcacj dxffa dxkyye eafocs edaqch efyyxx ephjnz eqzeyi evxia valentine-math-color-by-number fdyxre fgvnn floitk fmosqa free-valentine-color-by-number fvjgvi gjfaw glhlo gmmsyx gnyqwl gorslm gsdyip guvxuw gwjxxy gzmsol hdeoh hdpnya hjrzj hmdpn hmukzs hqscbh hreivn hwjdqm hxncbf hzjflg iccmoq ihrmge ikbniu ilirlz iqayc ivhmyc jcvxga jhhxsm jlhqhx jpjroe jsdfdo jxabad karqay kbnsyb kpvrfc lairfr lawzft ljcois lkoox lomyj lspui lttyfg mahdnr miwjnw mnejv mpnber mxlutf mxmta mzwgcq nbtht nbzahj nepqxf nktbk npkucy nwxkit ohaheg oigtd ojurml ookjvm otrkrj ovtam ovxytc phgdlc pkyvnu pmjrmb qgekkx qgnarp qhgbaa qjurzv qqnum rcsvdo rgkerj rhbkvl rjbjzsf rlarwb rlwnq rnlqbq sbnlfo snttxe sufdes svjvkg syxxi teacher-planner-printable thbcwu upwug urehd vbsjn vcjliv vctwfg vofoc vpvvgj vvcomr wnpvlv wqsyrf wunfvx wxsok wydnt xdqnr xdtbyt xeksci xgrre xibgwn xllctgt xmnbxb xqpexa xwrwaq xxmzdk xyblli xzlmiy yeoik yhggdl yituww ynozta yqpvi yyxbwf zahmun zfirdu zstvnv zuqpit".split(" ");
  // First matching rule decides the page a new product belongs to.
  var RULES = [
    ["pixel-fonts", /\bfonts?\b/i],
    ["vj-loops-and-backgrounds", /\bVJ\b|background loops|motion backgrounds?|video backgrounds?|cartoon .*loops|space backgrounds|aurora/i],
    ["video-overlays", /overlay|transitions?\b|lower thirds?|luma|callouts?|end screens?|subscribe|pop-ups?|\bHUD\b|\bSFX\b|highlight covers?|title animations?|countdown timers?|4K with transparency/i],
    ["colouring-and-maths-worksheets", /colou?r by number|colou?ring (book|pages?)|mandala colou?ring|maths? worksheets?/i],
    ["craft-and-pattern-files", /laser|3D print|ornaments?|cross stitch|knit|crochet|embroider|\bSVG\b|cut files?|wall art/i],
    ["holiday-printables", /christmas|valentine|easter|halloween|thanksgiving|mother'?s day|father'?s day|new year|advent|santa|hanukkah|diwali|ramadan|eid\b|st\.? patrick/i],
    ["teacher-and-classroom-printables", /teacher|classroom|school|times tables?|handwriting|spelling|phonics|homeschool|pupils?|reward|routine charts?|kindness|award certificates?|sight words|name plates/i],
    ["planners-and-spreadsheets", /planner|spreadsheet|tracker|journal|binder|calendar|log ?book|\blog\b|budget|savings|paper pack|stickers|bookmarks|workbook|templates?|invoice|checklist|offline app|yard sale|fillable/i],
    ["party-games-and-family-printables", /party|shower|\bgames?\b|escape room|bingo|scavenger|treasure hunt|egg hunt|movie night|conversation cards|road trip|sudoku|puzzles?|milestone cards/i],
    ["craft-and-pattern-files", /patterns?\b/i]
  ];
  function pageSlug() {
    var p = location.pathname.replace(/^\/+|\/+$/g, "").replace(/\.html$/, "");
    return p.split("/").pop();
  }
  function classify(name) {
    for (var i = 0; i < RULES.length; i++) if (RULES[i][1].test(name)) return RULES[i][0];
    return null;
  }
  function priceLabel(p) {
    var c = p.price_cents || 0;
    if (!c && p.pwyw) return "Free";
    var s = "$" + (c % 100 ? (c / 100).toFixed(2) : String(c / 100));
    return p.pwyw ? s + "+" : s;
  }
  function slugOf(a) {
    var m = (a.getAttribute("href") || "").match(/gumroad\.com\/l\/([^\/?#]+)/);
    return m ? m[1] : null;
  }
  function makeCard(doc, p) {
    var a = doc.createElement("a");
    a.className = "rel";
    a.href = "https://tesseraloft.gumroad.com/l/" + p.slug;
    a.rel = "noopener";
    var body = doc.createElement("div"); body.className = "rel-body";
    var n = doc.createElement("span"); n.className = "rel-name"; n.textContent = p.name;
    var meta = doc.createElement("span"); meta.className = "rel-meta";
    var pr = doc.createElement("span"); pr.textContent = priceLabel(p);
    var v = doc.createElement("span"); v.textContent = "View on Gumroad";
    meta.appendChild(pr); meta.appendChild(v); body.appendChild(n); body.appendChild(meta); a.appendChild(body);
    return a;
  }
  // Core, shared with the static refresh: apply the store list to a collection page document.
  function apply(doc, products, complete, page, opts) {
    opts = opts || {};
    var by = {};
    products.forEach(function (p) { by[p.slug] = p; });
    var root = doc.querySelector("main .wrap") || doc.body;
    var cards = root.querySelectorAll("a.rel");
    var onPage = {};
    for (var i = 0; i < cards.length; i++) {
      var a = cards[i], s = slugOf(a); if (!s) continue;
      var p = by[ALIAS[s] || s] || by[s];
      if (p) {
        onPage[p.slug] = 1;
        var n = a.querySelector(".rel-name"); if (n && n.textContent !== p.name) n.textContent = p.name;
        var pr = a.querySelector(".rel-meta span"); if (pr) pr.textContent = priceLabel(p);
      } else if (complete) {
        a.parentNode.removeChild(a);
      }
    }
    // drop groups left empty
    var groups = root.querySelectorAll("div.releases");
    for (var g = 0; g < groups.length; g++) {
      if (!groups[g].querySelector("a.rel")) {
        var h = groups[g].previousElementSibling;
        if (h && h.tagName === "H2") h.parentNode.removeChild(h);
        groups[g].parentNode.removeChild(groups[g]);
      }
    }
    // newly published products for this page
    var known = {}; (opts.known || KNOWN).forEach(function (k) { known[k] = 1; });
    var fresh = products.filter(function (p) { return !known[p.slug] && !onPage[p.slug] && classify(p.name) === page; });
    if (fresh.length) {
      var firstGroup = root.querySelector("h2.grp");
      var h2 = doc.createElement("h2"); h2.className = "grp"; h2.textContent = "New in this collection";
      var box = doc.createElement("div"); box.className = "releases";
      fresh.forEach(function (p) { box.appendChild(makeCard(doc, p)); });
      root.insertBefore(h2, firstGroup); root.insertBefore(box, firstGroup);
    }
    return { fresh: fresh.length };
  }
  window.TLShelf = { apply: apply, classify: classify, priceLabel: priceLabel, EP: EP };
  if (window.TL_SHELF_NO_AUTORUN) return;
  function run() {
    var page = pageSlug();
    fetch(EP, { method: "POST", headers: { "content-type": "application/json" }, body: "{}" })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        var d = r && r.Data; if (!d || !d.products || !d.products.length) return;
        var complete = d.count >= d.total && d.count >= KNOWN.length * 0.8;
        apply(document, d.products, complete, page);
      })
      .catch(function () { /* keep the static list */ });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();

window.TLPLAN = {"ADD": {"video-overlays": [["Atmosphere and film looks", ["fgvnn"]]], "colouring-and-maths-worksheets": [["Maths colour by number", ["fdyxre", "agtfgs", "jkslgn"]]], "planners-and-spreadsheets": [["Digital and printable planners", ["rhbkvl", "zahmun", "zfirdu"]], ["Fillable binders, journals and planners", ["upwug", "vcjliv", "ivhmyc", "pmjrmb", "sufdes", "vbsjn", "nbzahj", "gorslm", "ljcois"]], ["Budget and savings printables", ["ojurml", "mahdnr"]], ["Spreadsheets", ["dxkyye", "hjrzj", "efyyxx", "karqay", "qgekkx"]]], "holiday-printables": [["New Year, Valentine's Day and Mother's Day", ["xwrwaq"]]], "craft-and-pattern-files": [["Cross stitch, knit and seamless patterns", ["cpoioo"]]]}, "RENAME": {"holiday-printables": {"New Year, Valentine's Day and Mother's Day": "New Year, Valentine's, Mother's and Father's Day"}}, "NEWPAGES": {"teacher-and-classroom-printables": [["For teachers", ["teacher-planner-printable", "fmosqa", "floitk", "bavqs", "xqpexa", "jlhqhx", "hmukzs", "mnejv"]], ["Practice and activities for kids", ["rgkerj", "blpmin", "wxsok", "qhgbaa", "bbhoqo", "lspui"]]], "party-games-and-family-printables": [["Party and shower games", ["cufixk", "iccmoq", "xyblli", "lomyj", "mpnber"]], ["Family nights, trips and keepsakes", ["gnyqwl", "xdtbyt", "hdeoh", "syxxi", "xxmzdk", "lawzft"]]]}};
window.TLNEW = {
 "teacher-and-classroom-printables": {
  "title": "Teacher and Classroom Printables: Planners, Forms, Charts",
  "desc": "Fillable teacher and homeschool planners, gradebook, sub binder, award certificates, class job chart and practice packs for kids. A4 and US Letter.",
  "h1": "Teacher and classroom printables",
  "crumb": "Teacher and classroom printables",
  "intro": ["These are the pages a classroom runs on: a planner and a gradebook for the teacher, a binder for the day someone else covers your class, forms for parent meetings, award certificates, a jobs chart and name plates for the desks. Most are fillable PDFs, so you can type into them before you print, and many come in US and UK versions.",
            "For the children there are practice packs: times tables bingo for the whole class, trace and write handwriting pages, spelling word searches, reward and routine charts, a kindness challenge and a 100th day of school pack. Each product page lists the pages, paper sizes and ages before you buy."],
  "tips": ["Fillable PDFs can be typed into on screen, then printed as often as you need for your own class.", "Paper sizes and spelling versions are listed on each product page.", "Please do not resell or share the files themselves."],
  "related": [["colouring-and-maths-worksheets","Coloring and math worksheets"],["planners-and-spreadsheets","Planners and spreadsheets"]]
 },
 "party-games-and-family-printables": {
  "title": "Printable Party Games and Family Activity Printables",
  "desc": "Printable bridal and baby shower games, a kids' birthday kit, escape room, treasure hunt clues, family game and movie night kits and conversation cards.",
  "h1": "Party games and family printables",
  "crumb": "Party and family printables",
  "intro": ["Printables for get-togethers: bridal and baby shower games with bingo cards, a kids' birthday kit in two themes, an escape room for children, and rhyming clue cards for an egg hunt or a treasure hunt. Print at home, cut, and play.",
            "For quieter evenings there are family game night and movie night kits, 150 conversation cards for the dinner table, a road trip pack for the car, large print sudoku and baby milestone cards. Each product page shows what is inside before you buy."],
  "tips": ["Print games on card stock if you want to use them again.", "Paper sizes are listed on each product page.", "The files are for your own parties and family use; please do not resell or share them."],
  "related": [["holiday-printables","Holiday printables"],["teacher-and-classroom-printables","Teacher and classroom printables"]]
 }
}
;
window.TLKNOWN = "agtfgs ahnny ajefq aljvbi apboli apxmos asanww ayzfc bavqs bbhoqo bffdp blpmin btlsrzo cadbof cbopb chwvhb cpoioo cufixk cufnh cwskp dqzlxt drcacj dxffa dxkyye eafocs edaqch efyyxx ephjnz eqzeyi evxia valentine-math-color-by-number fdyxre fgvnn floitk fmosqa free-valentine-color-by-number fvjgvi gjfaw glhlo gmmsyx gnyqwl gorslm gsdyip guvxuw gwjxxy gzmsol hdeoh hdpnya hjrzj hmdpn hmukzs hqscbh hreivn hwjdqm hxncbf hzjflg iccmoq ihrmge ikbniu ilirlz iqayc ivhmyc jcvxga jhhxsm jlhqhx jpjroe jsdfdo jxabad karqay kbnsyb kpvrfc lairfr lawzft ljcois lkoox lomyj lspui lttyfg mahdnr miwjnw mnejv mpnber mxlutf mxmta mzwgcq nbtht nbzahj nepqxf nktbk npkucy nwxkit ohaheg oigtd ojurml ookjvm otrkrj ovtam ovxytc phgdlc pkyvnu pmjrmb qgekkx qgnarp qhgbaa qjurzv qqnum rcsvdo rgkerj rhbkvl rjbjzsf rlarwb rlwnq rnlqbq sbnlfo snttxe sufdes svjvkg syxxi teacher-planner-printable thbcwu upwug urehd vbsjn vcjliv vctwfg vofoc vpvvgj vvcomr wnpvlv wqsyrf wunfvx wxsok wydnt xdqnr xdtbyt xeksci xgrre xibgwn xllctgt xmnbxb xqpexa xwrwaq xxmzdk xyblli xzlmiy yeoik yhggdl yituww ynozta yqpvi yyxbwf zahmun zfirdu zstvnv zuqpit".split(" ");
window.TLFOOT = [["teacher-and-classroom-printables", "Teacher and classroom printables"], ["party-games-and-family-printables", "Party games and family printables"]];
window.TLgetProducts = async function () {
  const r = await fetch(TLShelf.EP, { method: "POST", headers: { "content-type": "application/json" }, body: "{}" }).then(r => r.json());
  const d = r.Data; if (!d || d.count < d.total || d.count < 150) throw new Error("incomplete list " + (d && d.count));
  window.TLP = d.products; return d.products.length;
};
window.TLfinish = function (doc) {
  // ItemList JSON-LD from the cards
  const ld = doc.querySelector('script[type="application/ld+json"]');
  if (ld) {
    const j = JSON.parse(ld.textContent);
    const items = [...doc.querySelectorAll("main a.rel")].map((a, i) => ({ "@type": "ListItem", position: i + 1, url: a.getAttribute("href"), name: a.querySelector(".rel-name").textContent }));
    for (const g of j["@graph"] || []) if (g["@type"] === "ItemList") { g.numberOfItems = items.length; g.itemListElement = items; }
    ld.textContent = JSON.stringify(j);
  }
  // footer links to the new pages
  const fn = doc.querySelector('footer nav[aria-label="All collections"]');
  if (fn) {
    const before = fn.querySelector('a[href="/2027-printable-calendar.html"]');
    for (const [s, t] of TLFOOT) if (!fn.querySelector('a[href="/' + s + '.html"]')) { const a = doc.createElement("a"); a.href = "/" + s + ".html"; a.textContent = t; fn.insertBefore(a, before); }
  }
  // live refresh script
  if (!doc.querySelector('script[src="/static/shelf-live.js"]')) { const s = doc.createElement("script"); s.defer = true; s.src = "/static/shelf-live.js"; doc.head.appendChild(s); doc.head.appendChild(doc.createTextNode("\n")); }
  return "<!doctype html>\n" + doc.documentElement.outerHTML + "\n";
};
function TLcard(doc, slug) {
  const p = TLP.find(x => x.slug === slug) || TLP.find(x => x.slug === ({ jkslgn: "free-valentine-color-by-number" })[slug]);
  if (!p) throw new Error("not live " + slug);
  const a = doc.createElement("a"); a.className = "rel"; a.href = "https://tesseraloft.gumroad.com/l/" + slug; a.rel = "noopener";
  a.innerHTML = '<div class="rel-body"><span class="rel-name"></span><span class="rel-meta"><span></span><span>View on Gumroad</span></span></div>';
  a.querySelector(".rel-name").textContent = p.name; a.querySelector(".rel-meta span").textContent = TLShelf.priceLabel(p);
  return a;
}
function TLgroups(doc, adds) {
  const root = doc.querySelector("main .wrap");
  const good = [...root.querySelectorAll("h2.grp")].find(h => h.textContent.trim() === "Good to know");
  const have = new Set([...root.querySelectorAll("a.rel")].map(a => a.getAttribute("href").split("/l/")[1]));
  for (const [gname, slugs] of adds) {
    let h = [...root.querySelectorAll("h2.grp")].find(x => x.textContent.trim() === gname);
    let box;
    if (h) box = h.nextElementSibling;
    else { h = doc.createElement("h2"); h.className = "grp"; h.textContent = gname; box = doc.createElement("div"); box.className = "releases"; box.appendChild(doc.createTextNode("\n")); root.insertBefore(h, good); root.insertBefore(doc.createTextNode("\n"), good); root.insertBefore(box, good); root.insertBefore(doc.createTextNode("\n"), good); }
    for (const s of slugs) if (!have.has(s)) { box.appendChild(TLcard(doc, s)); box.appendChild(doc.createTextNode("\n")); have.add(s); }
  }
}
window.TLtransform = function (text, page) {
  const doc = new DOMParser().parseFromString(text, "text/html");
  const ren = (TLPLAN.RENAME || {})[page] || {};
  for (const h of doc.querySelectorAll("main h2.grp")) if (ren[h.textContent.trim()]) h.textContent = ren[h.textContent.trim()];
  const adds = (TLPLAN.ADD[page] || []).map(([g, l]) => [ren[g] || g, l]);
  TLgroups(doc, adds);
  const res = TLShelf.apply(doc, TLP, true, page, { known: TLKNOWN });
  return TLfinish(doc);
};
window.TLnewPage = function (templateText, page) {
  const c = TLNEW[page], url = "https://www.tesseraloft.com/" + page + ".html";
  const doc = new DOMParser().parseFromString(templateText, "text/html");
  doc.title = c.title;
  const setc = (sel, v) => { const m = doc.querySelector(sel); if (m) m.setAttribute(m.tagName === "LINK" ? "href" : "content", v); };
  setc('meta[name="description"]', c.desc); setc('link[rel="canonical"]', url); setc('meta[property="og:title"]', c.title); setc('meta[property="og:description"]', c.desc); setc('meta[property="og:url"]', url);
  const root = doc.querySelector("main .wrap");
  const cr = root.querySelector(".crumbs"); cr.lastChild.textContent = " / " + c.crumb;
  root.querySelector("h1").textContent = c.h1;
  const intro = root.querySelector(".intro"); intro.innerHTML = ""; for (const t of c.intro) { const p = doc.createElement("p"); p.textContent = t; intro.appendChild(p); }
  for (const n of [...root.querySelectorAll(".free-note")]) n.remove();
  const good = [...root.querySelectorAll("h2.grp")].find(h => h.textContent.trim() === "Good to know");
  // remove old groups
  let n = intro.nextSibling;
  while (n && n !== good) { const nx = n.nextSibling; n.remove(); n = nx; }
  root.insertBefore(doc.createTextNode("\n"), good);
  TLgroups(doc, TLPLAN.NEWPAGES[page]);
  const ul = root.querySelector("ul.good"); ul.innerHTML = ""; for (const t of c.tips) { const li = doc.createElement("li"); li.textContent = t; ul.appendChild(li); }
  const rl = root.querySelector(".rel-links"); const store = rl.querySelector("a.btn:not(.btn-ghost-dark)");
  for (const a of [...rl.querySelectorAll("a.btn-ghost-dark")]) a.remove();
  for (const [s, t] of c.related) { const a = doc.createElement("a"); a.className = "btn btn-ghost-dark"; a.href = "/" + s + ".html"; a.textContent = t; rl.insertBefore(a, store); }
  const ld = doc.querySelector('script[type="application/ld+json"]');
  const B = "https://www.tesseraloft.com";
  ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": [
    { "@type": "CollectionPage", "@id": url + "#page", url: url, name: c.h1, description: c.desc, isPartOf: { "@id": B + "/#site" }, inLanguage: "en" },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Tesseraloft", item: B + "/" }, { "@type": "ListItem", position: 2, name: c.crumb, item: url }] },
    { "@type": "ItemList", name: c.h1, numberOfItems: 0, itemListElement: [] }] });
  return TLfinish(doc);
};
"driver ready";
