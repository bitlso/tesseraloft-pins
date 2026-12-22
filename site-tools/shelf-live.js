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
