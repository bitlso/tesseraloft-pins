// One-off: links the new product pages from the existing pages, sitemap and shelf-live.js. Exact text replacements only.
import fs from "node:fs";
const S = "https://www.tesseraloft.com", G = "https://tesseraloft.gumroad.com/l/", OLD = "valentines-math-color-by-number.html", NEW = "valentine-math-color-by-number";
const M = { ewvdqj: NEW, jhhxsm: "classroom-valentine-cards-printable", ovtam: "heart-overlay-video", qhgbaa: "100th-day-of-school-printables", thbcwu: "2027-monthly-calendar-printable", wnpvlv: "2027-digital-planner", vctwfg: "budget-planner-spreadsheet", lkoox: "wedding-planner-binder-printable" };
const pages = ["video-overlays", "vj-loops-and-backgrounds", "planners-and-spreadsheets", "colouring-and-maths-worksheets", "holiday-printables", "pixel-fonts", "craft-and-pattern-files", "teacher-and-classroom-printables", "party-games-and-family-printables", "2027-printable-calendar"].map(s => `public/${s}.html`).concat("public/valentine-color-by-number/index.html", "index.html");
const out = {}, log = [];
for (const f of pages) {
  let t = fs.readFileSync(f, "utf8"), cards = 0, ld = 0;
  const old = t.split("/" + OLD).length - 1;
  t = t.split("/" + OLD).join("/" + NEW);
  for (const [k, v] of Object.entries(M)) {
    t = t.replace(new RegExp(`<a class="rel" href="${G}${k}" rel="noopener">([\\s\\S]*?)</a>`, "g"), (m, b) => { cards++; return `<a class="rel" href="/${v}" data-store="${k}">${b.replace("View on Gumroad", "See the pages")}</a>`; });
    t = t.replace(new RegExp(`("url": ?")${G}${k}"`, "g"), (m, a) => { ld++; return `${a}${S}/${v}"`; });
    t = t.replace(`<a href="${G}${k}" rel="noopener">full Valentine`, `<a href="/${v}">full Valentine`);
  }
  out[f] = t;
  const left = Object.keys(M).filter(k => t.includes(G + k + '"'));
  log.push(`${f}: old links ${old}, cards ${cards}, list entries ${ld}, gumroad links left ${left.join(" ") || "none"}`);
}
let j = fs.readFileSync("public/static/shelf-live.js", "utf8");
if (!j.includes("return m ? m[1] : null;")) throw new Error("shelf-live.js differs");
out["public/static/shelf-live.js"] = j.replace("return m ? m[1] : null;", 'return m ? m[1] : a.getAttribute("data-store");');
let x = fs.readFileSync("public/sitemap.xml", "utf8");
const line = s => `  <url><loc>${S}/${s}</loc><lastmod>2026-12-22</lastmod><priority>0.8</priority></url>\n`;
const re = new RegExp(`  <url><loc>${S}/${OLD.replace(".", "\\.")}</loc>.*?</url>\\n`);
if (!re.test(x)) throw new Error("sitemap differs");
out["public/sitemap.xml"] = x.replace(re, Object.values(M).map(line).join(""));
for (const f in out) fs.writeFileSync(f, out[f]);
console.log(log.join("\n")); console.log("wrote " + Object.keys(out).length + " files");
