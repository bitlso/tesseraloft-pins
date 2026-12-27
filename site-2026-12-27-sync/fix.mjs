// tesseraloft.com SEO fixes, 23 Dec 2026. Run from the project root: node <dir>/fix.mjs <1|2|sync>
// Every replacement is checked; nothing is written if one check fails.
import fs from 'fs'; import path from 'path'; import {fileURLToPath} from 'url';
const DIR=path.dirname(fileURLToPath(import.meta.url)), stage=process.argv[2], P=JSON.parse(fs.readFileSync(path.join(DIR,'store.json'),'utf8'));
const bySlug={}; for(const k in P) bySlug[P[k].slug]=k;
const id=s=>P[s]?s:bySlug[s];
const PAID={thbcwu:500,wnpvlv:500,lkoox:500,ihrmge:400,cufixk:500,avfape:500,jadcx:400,xwriym:300,lxohhn:600,xmnbxb:500,yhggdl:400,hjrzj:400,blpmin:400,ojurml:400,ikbniu:900,gzmsol:400,mzwgcq:400,zfirdu:400,mnejv:500,mahdnr:400,vctwfg:400,lttyfg:400,wunfvx:500,vbsjn:500,qhgbaa:400,hdeoh:300,sbnlfo:800,oigtd:300,upwug:400,bbhoqo:400,ivhmyc:300,yyxbwf:500,vcjliv:400,zahmun:500,qgekkx:400,ewvdqj:400,jhhxsm:400,aljvbi:400,floitk:500,xqpexa:400,gorslm:400,xyblli:400,ohaheg:400,xgrre:500,svjvkg:400,lomyj:500,mpnber:400,iccmoq:400,dfneec:300,mzigf:300,zcvib:300,hreivn:300,eafocs:400,pkyvnu:400,karqay:600,pdxuam:400,dxkyye:300,bavqs:400,wxsok:400,otfff:400,rlwnq:300,urehd:400,kgisuz:400,fdyxre:400,opgzsy:300,agtfgs:400,xxmzdk:300,rgkerj:300,fwjqm:400,etcsq:400,xbspmg:300,zolqhq:300,lfydef:500,lspui:300,chwvhb:900,mcush:400,gnyqwl:400,nmvbkd:300,qjurzv:400,cpoioo:500,jlhqhx:400,xwrwaq:400,obtohq:500,fmosqa:400,ajtua:500};
const OWN={ojurml:'/printable-cash-envelopes',hjrzj:'/debt-payoff-planner-spreadsheet',ewvdqj:'/valentine-math-color-by-number',jhhxsm:'/classroom-valentine-cards-printable',ovtam:'/heart-overlay-video',qhgbaa:'/100th-day-of-school-printables',thbcwu:'/2027-monthly-calendar-printable',wnpvlv:'/2027-digital-planner',vctwfg:'/budget-planner-spreadsheet',lkoox:'/wedding-planner-binder-printable',yyxbwf:'/2027-goal-planner',lxohhn:'/resume-templates-word',xmnbxb:'/wedding-planner-spreadsheet',qgekkx:'/job-application-tracker',zahmun:'/2027-moon-calendar',zfirdu:'/chronological-bible-reading-plan',mzwgcq:'/gratitude-journal-printable',gzmsol:'/reading-journal-printable',ikbniu:'/small-business-spreadsheet',lttyfg:'/winter-color-by-number',mnejv:'/homeschool-planner-printable',mahdnr:'/savings-challenge-printable',yhggdl:'/meal-planner-printable',blpmin:'/handwriting-practice-sheets',xwriym:'/valentine-bingo-cards-printable',avfape:'/open-when-letters',jadcx:'/galentines-games-printable',cufixk:'/bridal-shower-games-printable',wunfvx:'/recipe-binder-printable',vbsjn:'/garden-planner-printable',hdeoh:'/conversation-cards-for-couples',sbnlfo:'/rental-property-spreadsheet',oigtd:'/printable-bookmarks-to-color',upwug:'/fitness-planner-printable',bbhoqo:'/printable-reward-chart',ivhmyc:'/study-planner-printable',vcjliv:'/adhd-cleaning-planner',aljvbi:'/easter-math-color-by-number',floitk:'/substitute-teacher-binder',xqpexa:'/end-of-year-awards-for-students',gorslm:'/yard-sale-signs-printable',xyblli:'/happy-birthday-banner-printable',ohaheg:'/mothers-day-printables',xgrre:'/home-management-binder',svjvkg:'/travel-planner-printable',lomyj:'/printable-escape-room',mpnber:'/easter-egg-hunt-clues',iccmoq:'/baby-shower-games-printable',dfneec:'/valentine-classroom-party-games',mzigf:'/love-coupons-printable',zcvib:'/date-night-jar-printable',hreivn:'/printable-graph-paper',eafocs:'/instagram-highlight-covers',pkyvnu:'/printable-wall-art',karqay:'/invoice-template',pdxuam:'/sight-words-flash-cards',dxkyye:'/zero-based-budget-template',bavqs:'/parent-teacher-conference-forms',wxsok:'/year-3-to-6-spelling-words',otfff:'/medication-tracker-printable',rlwnq:'/net-worth-tracker-spreadsheet',urehd:'/mandala-coloring-pages-printable',kgisuz:'/printable-mazes-for-kids',fdyxre:'/multiplication-color-by-number',opgzsy:'/large-print-word-search-printable',agtfgs:'/animal-math-color-by-number'};
const usd=c=>'$'+(c%100?(c/100).toFixed(2):c/100);
const label=k=>P[k].c?usd(P[k].c):PAID[k]?'Free version, paid from '+usd(PAID[k]):'Free';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const B='https://www.tesseraloft.com', G='https://tesseraloft.gumroad.com/l/', TODAY='2026-12-23';
const out={}; const fail=m=>{console.error('STOP: '+m);process.exit(1)};
const rd=f=>out[f]??fs.readFileSync(f,'utf8'); const wr=(f,s)=>{out[f]=s};
const sub=(f,a,b,n=1)=>{const s=rd(f),c=s.split(a).length-1; if(c!==n)fail(`${f}: expected ${n}, found ${c}: ${a.slice(0,90)}`); wr(f,s.split(a).join(b))};
const card=k=>`<a class="rel" href="${OWN[k]||G+P[k].slug}"${OWN[k]?` data-store="${P[k].slug}"`:' rel="noopener"'}><div class="rel-body"><span class="rel-name">${esc(P[k].name)}</span><span class="rel-meta"><span>${label(k)}</span><span>${OWN[k]?'See the pages':'View on Gumroad'}</span></span></div></a>`;
const CARD=/<a class="rel" [^>]*>[\s\S]*?<\/a>/g;
const keyOf=c=>{const m=c.match(/gumroad\.com\/l\/([^"\/?#]+)/)||c.match(/data-store="([^"]+)"/);return m&&id(m[1])};
const keyByPage=c=>{const h=c.match(/href="([^"]+)"/)[1];return Object.keys(OWN).find(k=>OWN[k]===h)||keyOf(c)};
const RETIRED=['rhbkvl','lwciwc','ykjpy','jkslgn','qbexf']; // separate free products whose main product now has a Free version (25 Dec 2026): their cards are dropped
const resync=f=>wr(f,rd(f).replace(CARD,c=>{const k=keyOf(c)||keyByPage(c);if(!k)fail(f+': unknown card '+c.slice(0,120));return RETIRED.includes(k)?'@@RETIRED@@':card(k)}).replace(/@@RETIRED@@\n?/g,''));
const sm=()=>rd('public/sitemap.xml');
const smDate=(u,d=TODAY)=>{const s=sm(),r=new RegExp('(<loc>'+(B+u).replace(/[.]/g,'\\.')+'</loc><lastmod>)[0-9-]+');if(!r.test(s))fail('sitemap '+u);wr('public/sitemap.xml',s.replace(r,'$1'+d))};

if(stage==='1'){
  resync('public/planners-and-spreadsheets.html'); list('public/planners-and-spreadsheets.html');
  if(!sm().includes('/2027-goal-planner<')) sub('public/sitemap.xml','</urlset>',`  <url><loc>${B}/2027-goal-planner</loc><lastmod>${TODAY}</lastmod><priority>0.8</priority></url>\n</urlset>`);
  for(const u of ['/2027-monthly-calendar-printable','/budget-planner-spreadsheet','/wedding-planner-binder-printable','/planners-and-spreadsheets.html']) smDate(u);
  shelfScript();
}
function list(f){ // the ItemList in the page data follows the cards
  const s=rd(f),m=s.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);const j=JSON.parse(m[1]),l=j['@graph'].find(x=>x['@type']==='ItemList');if(!l)fail(f+': no ItemList');
  const ks=[...new Set((s.match(CARD)||[]).map(keyOf))]; l.numberOfItems=ks.length; l.itemListElement=ks.map((k,i)=>({'@type':'ListItem',position:i+1,url:OWN[k]?B+OWN[k]:G+P[k].slug,name:P[k].name}));
  wr(f,s.replace(m[0],()=>`<script type="application/ld+json">${JSON.stringify(j).replace(/</g,'\\u003c')}</script>`));
}
function shelfScript(){
  const f='public/static/shelf-live.js'; let s=rd(f);
  const al=Object.keys(P).filter(k=>P[k].slug!==k).map(k=>`${k}: "${P[k].slug}"`).join(', ');
  const one=(r,b)=>{if((s.match(new RegExp(r.source,r.flags+'g'))||[]).length!==1)fail('shelf-live.js: '+r);s=s.replace(r,()=>b)};
  one(/var ALIAS = \{[^}]*\};/,`var ALIAS = { ${al} };\n  // Products whose lowest version is free: lowest PAID version in cents (checked on Gumroad 23 Dec 2026).\n  // Store slugs. Add a product here when it gets a free version next to paid ones.\n  var PAID_FROM = { ${Object.keys(PAID).map(k=>`"${P[k].slug}": ${PAID[k]}`).join(', ')} };`);
  one(/\/\/ Every product placed on a collection page on 22 Dec 2026/,'// Every product placed on a collection page on 23 Dec 2026');
  one(/var KNOWN = "[^"]*"\.split\(" "\);/,`var KNOWN = "${Object.values(P).map(p=>p.slug).sort().join(' ')}".split(" ");`);
  one(/if \(!c && p\.pwyw\) return "Free";/,`if (!c && PAID_FROM[p.slug]) return "Free version, paid from " + usd(PAID_FROM[p.slug]);\n    if (!c) return /\\bfree\\b/i.test(p.name) ? "Free" : "Free version";`);
  one(/var s = "\$" \+ \(c % 100 \? \(c \/ 100\)\.toFixed\(2\) : String\(c \/ 100\)\);/,'var s = usd(c);');
  one(/  function priceLabel\(p\) \{/,'  function usd(c) { return "$" + (c % 100 ? (c / 100).toFixed(2) : String(c / 100)); }\n  function priceLabel(p) {');
  one(/\} else if \(complete\) \{/,'} else if (complete && (a.getAttribute("href") || "").charAt(0) !== "/") { // cards of our own pages stay');
  wr(f,s);
}
if(stage==='2'){
  const add=(f,h,ks,after)=>{ // put cards at the end of a group; a new group goes before the group "after"
    let s=rd(f); const H=`<h2 class="grp">${h}</h2>`, cards=ks.map(card).join('\n');
    if(s.split(H).length===2){const i=s.indexOf(H),j=s.indexOf('\n</div>',i);if(j<0)fail(f+' '+h);s=s.slice(0,j)+'\n'+cards+s.slice(j)}
    else{const A=`<h2 class="grp">${after}</h2>`;if(s.split(A).length!==2)fail(f+': no group '+after);s=s.replace(A,()=>`${H}\n<div class="releases">\n${cards}\n</div>\n${A}`)}
    wr(f,s)};
  const p=n=>`public/${n}.html`, GOOD='Good to know';
  const pages=['planners-and-spreadsheets','video-overlays','vj-loops-and-backgrounds','colouring-and-maths-worksheets','holiday-printables','pixel-fonts','craft-and-pattern-files','teacher-and-classroom-printables','party-games-and-family-printables'];
  add(p('planners-and-spreadsheets'),'Digital and printable planners',['lwciwc']);
  add(p('planners-and-spreadsheets'),'Job search',['ykjpy','lxohhn'],'Offline tools and forms');
  add(p('planners-and-spreadsheets'),'Offline tools and forms',['pddbyj','febaew','fedefr','dhyalg']);
  add(p('video-overlays'),'Atmosphere and film looks',['ieifb']);
  add(p('video-overlays'),'Titles, transitions and graphics with transparency',['umufv','mderoa']);
  add(p('video-overlays'),'Sounds and music loops',['xixsaz','xdtlda','edapb','yazlef'],GOOD);
  add(p('video-overlays'),'Calculators and subtitle tools',['pddbyj','febaew','fedefr','dhyalg'],GOOD);
  add(p('craft-and-pattern-files'),'Textures and gradient backgrounds',['ajtua','zdyidx','qgcetw'],GOOD);
  add(p('teacher-and-classroom-printables'),'For teachers',['nxhsap']);
  add(p('teacher-and-classroom-printables'),'Practice and activities for kids',['fmwohx']);
  add(p('party-games-and-family-printables'),'Party and shower games',['jadcx']);
  const hol=p('holiday-printables'), OLD="New Year, Valentine's, Mother's and Father's Day", NEW="New Year, Mother's and Father's Day";
  sub(hol,`<h2 class="grp">${OLD}</h2>`,`<h2 class="grp">${NEW}</h2>`);
  wr(hol,rd(hol).replace(CARD,c=>keyOf(c)==='jhhxsm'?'@@':c).replace('@@\n',''));
  add(hol,"Valentine's and Galentine's Day",['jhhxsm','qbexf','xwriym','dfneec','ewvdqj','avfape','mzigf','zcvib','jadcx','ovtam'],NEW);
  for(const n of pages){resync(p(n));list(p(n));smDate('/'+n+'.html')}
  // the free calendar page
  resync(p('2027-printable-calendar')); smDate('/2027-printable-calendar.html');
  // "You may also like" prices on the product pages
  for(const n of ['100th-day-of-school-printables','2027-digital-planner','classroom-valentine-cards-printable','heart-overlay-video','valentine-math-color-by-number']){
    const f=`public/${n}/index.html`;
    wr(f,rd(f).replace(CARD,c=>{const k=keyByPage(c);if(!k)return c;c=c.replace(/(<span class="rel-meta"><span>)[^<]*/,(_,a)=>a+label(k));if(k==='yyxbwf')c=c.replace(/href="[^"]*"/,'href="/2027-goal-planner"').replace('2027 Goal Setting Workbook','2027 goal planner');return c}));
    smDate('/'+n);
  }
  planner();
  // home page
  const js='public/static/site.js';
  sub(js,'"wnpvlv"','"'+P.wnpvlv.slug+'"');
  sub(js,'  function render(list,total,skipShelves){',`  // Products with a free version next to paid ones: lowest PAID version in cents. Same list as in shelf-live.js.\n  var PAID_FROM={${Object.keys(PAID).map(k=>`"${P[k].slug}":${PAID[k]}`).join(',')}};\n  function kind(p){return p.price_cents?(p.pwyw?"Pay what you want":"One-time price"):"Free version";}\n  function cost(p){if(p.price_cents)return money(p.price_cents)+(p.pwyw?"+":"");return PAID_FROM[p.slug]?"paid from "+money(PAID_FROM[p.slug]):"Free";}\n  function render(list,total,skipShelves){`);
  sub(js,'esc(p.pwyw?"Pay what you want":"One-time price")','esc(kind(p))');
  sub(js,'esc(money(p.price_cents||0))+(p.pwyw?"+":"")','esc(cost(p))');
  let h=rd('index.html');
  const nav=['collections','new','about','contact'];for(const n of nav){if(!h.includes(`href="#${n}"`))fail('home nav '+n);h=h.split(`href="#${n}"`).join(`href="/#${n}"`)}
  if(h.split('</head>').length!==2)fail('home head');
  wr('index.html',h.replace('</head>',()=>`<script>
/* EZsite serves this page for every address it does not know. Show "not found" there and keep it out of search engines. */
(function(){var p=location.pathname;if(p==="/"||p==="/index.html")return;
var d=document,m=d.createElement("meta");m.name="robots";m.content="noindex";d.head.appendChild(m);
var c=d.querySelector('link[rel="canonical"]');if(c)c.remove();d.title="Not found · Tesseraloft";
var s=d.createElement("style");s.textContent="main{visibility:hidden}";d.head.appendChild(s);
d.addEventListener("DOMContentLoaded",function(){var a=d.getElementById("main"),n=d.getElementById("all-collections");a.className="page";a.innerHTML='<h1>This tile is missing.</h1><p>The page you were looking for is not here. Try the <a href="/">home page</a>, the <a href="https://tesseraloft.gumroad.com">store</a> or a collection below.</p>';
if(n){n.removeAttribute("class");n.style.paddingTop="28px";a.appendChild(n)}s.remove()})})();
</script>
</head>`)); smDate('/');
  // privacy and 404
  const d='How tesseraloft.com handles your data.';
  sub('public/privacy.html',`<meta name="description" content="${d}">`,`<meta name="description" content="${d}"><link rel="canonical" href="${B}/privacy.html"><meta property="og:type" content="website"><meta property="og:site_name" content="Tesseraloft"><meta property="og:title" content="Privacy · Tesseraloft"><meta property="og:description" content="${d}"><meta property="og:url" content="${B}/privacy.html"><meta property="og:image" content="${B}/static/og.jpg"><meta name="twitter:card" content="summary_large_image">`);
  sub('public/404.html','<title>Not found · Tesseraloft</title>','<title>Not found · Tesseraloft</title><meta name="robots" content="noindex">'); smDate('/privacy.html');
  // old Valentine address, anywhere it is left
  const walk=x=>fs.readdirSync(x,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(x,e.name)):/\.(html|txt)$/.test(e.name)?[path.join(x,e.name)]:[]);
  for(const f of walk('public')){if(f.endsWith('/valentines-math-color-by-number.html'))continue;const s=rd(f);if(s.includes('/valentines-math-color-by-number.html')){wr(f,s.split('/valentines-math-color-by-number.html').join('/valentine-math-color-by-number'));console.log('old Valentine link fixed in '+f)}}
}
if(stage==='sync'){ // after a product is renamed, repriced or gets a free version: change store.json and PAID, then run this
  const one=(f,r,b)=>{const s=rd(f);if((s.match(new RegExp(r.source,'g'))||[]).length!==1)fail(f+': '+r);wr(f,s.replace(r,()=>b))}, j='public/static/shelf-live.js';
  one(j,/var ALIAS = \{[^}]*\};/,`var ALIAS = { ${Object.keys(P).filter(k=>P[k].slug!==k).map(k=>`${k}: "${P[k].slug}"`).join(', ')} };`);
  one(j,/var PAID_FROM = \{[^}]*\};/,`var PAID_FROM = { ${Object.keys(PAID).map(k=>`"${P[k].slug}": ${PAID[k]}`).join(', ')} };`);
  one(j,/var KNOWN = "[^"]*"\.split\(" "\);/,`var KNOWN = "${Object.values(P).map(p=>p.slug).sort().join(' ')}".split(" ");`);
  one('public/static/site.js',/var PAID_FROM=\{[^}]*\};/,`var PAID_FROM={${Object.keys(PAID).map(k=>`"${P[k].slug}":${PAID[k]}`).join(',')}};`);
  for(const n of ['planners-and-spreadsheets','video-overlays','vj-loops-and-backgrounds','colouring-and-maths-worksheets','holiday-printables','pixel-fonts','craft-and-pattern-files','teacher-and-classroom-printables','party-games-and-family-printables']){resync(`public/${n}.html`);list(`public/${n}.html`)}
  for(const f in out) if(out[f]===fs.readFileSync(f,'utf8')) delete out[f];
}
function planner(){
  const f='public/2027-digital-planner/index.html', D0='2027 digital planner PDF with linked tabs for GoodNotes and similar apps: 12 months, 53 weeks, habit trackers and notes, in light and dark versions.', D1='2027 digital planner PDF with linked tabs for GoodNotes and similar apps: months, weeks, goals and habit trackers. Free sample, Core $5, Pro $9.', U=G+P.wnpvlv.slug;
  sub(f,D0,D1,3);
  sub(f,'"offers": {"@type": "Offer", "price": "9.00", "priceCurrency": "USD",','"offers": {"@type": "AggregateOffer", "lowPrice": "0.00", "highPrice": "9.00", "offerCount": 3, "priceCurrency": "USD",');
  sub(f,G+'wnpvlv',U,3);
  sub(f,'>Buy for $9</a>','>See the versions on Gumroad</a>',2);
  sub(f,'Tap March, land on March. Tap a week number, land on that week. 101 pages with about 1,850 links between them, so you spend your time writing instead of swiping.','Tap a tab to reach any month, tap a date to go to it, and tap the link at the top to step back. Try the free 19-page sample first, then choose Core with 95 pages or Pro with 560.');
  sub(f,'<p class="note"> Instant download.','<p class="note">Free sample, Core $5, Pro $9. Instant download.');
  sub(f,'<dd>101, landscape 4:3</dd>','<dd>95 in Core, 560 in Pro</dd>');
  sub(f,'<dt>Themes</dt><dd>Light and dark, both included</dd>','<dt>Price</dt><dd>Free sample, Core $5, Pro $9</dd>');
  sub(f,'<dd>4 linked PDFs, dated for 2027</dd>','<dd>Linked PDFs, dated for 2027</dd>');
  let s=rd(f); const n0=(s.match(/<a class="shot" [^>]*midnight[^>]*>[\s\S]*?<\/a>\n?/g)||[]).length; if(n0!==2)fail('dark pictures '+n0);
  s=s.replace(/<a class="shot" [^>]*midnight[^>]*>[\s\S]*?<\/a>\n?/g,'');
  s=s.replace(/"image": \[[^\]]*\]/,`"image": ["${B}/static/shop/2027-digital-planner/year-at-a-glance.jpg", "${B}/static/shop/2027-digital-planner/week-page.jpg"]`);
  const cut=(a,b,t)=>{const i=s.indexOf(a),j=s.indexOf(b);if(i<0||j<i||s.split(a).length!==2||s.split(b).length!==2)fail('planner text '+a);s=s.slice(0,i)+t+s.slice(j)};
  cut('<h2>A minute with the planner</h2>','<h2>Following links in GoodNotes</h2>',`<p>The pictures on this page show an earlier design. The planner now opens like a leather journal, and <a href="${U}" rel="noopener">its Gumroad page</a> has pictures of the current pages.</p>
<h2>What is in each version</h2>
<ul><li><strong>Free sample:</strong> 19 pages with the year at a glance, 12 linked months and notes, so you can try the tabs and links on your own tablet.</li><li><strong>Core, $5:</strong> 95 pages with the year at a glance, 12 months, 53 weeks, goals, 12 habit trackers and 12 notes pages.</li><li><strong>Pro, $9:</strong> 560 pages, with a page for every day from November 1, 2026 to December 31, 2027. It adds 10 life templates such as a monthly budget and a meal plan, 5 sticker sheets and 25 notes pages.</li></ul>
`);
  cut('<h2>Light or dark, Monday or Sunday</h2>','<h2>Tips</h2>',`<h2>Which file to import</h2>
<p>Core comes as landscape files, one with a Sunday start and one with a Monday start. Pro has both in landscape and in portrait. Import one file, not all of them, and stay with it from January, since your handwriting doesn't move across when you switch files.</p>
<p>The free plan of GoodNotes takes files up to 5 MB. Every PDF in the free sample and Core is under that. The Pro files are about 14 MB each, so they need a paid GoodNotes plan or another PDF app that takes files this size.</p>
`);
  wr(f,s);
  const Q="No. It is a standard PDF with standard page links, and we checked that all the links are in the file. If they don", R="No. It is a standard PDF with standard page links. Try the free sample in your app first. If you buy and the links don"; sub(f,Q,R,2);
}
for(const f in out){fs.writeFileSync(f,out[f]);console.log('written '+f+' '+Buffer.byteLength(out[f]))}
console.log('DONE stage '+stage);
