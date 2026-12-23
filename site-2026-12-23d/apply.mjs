// Fact correction on /classroom-valentine-cards-printable to match the live Gumroad product. Run from the project root.
// Every replacement is counted; nothing is written if one fails.
import fs from 'fs';
const F='public/classroom-valentine-cards-printable/index.html', D='2026-12-23', G='https://tesseraloft.gumroad.com/l/';
let s=fs.readFileSync(F,'utf8'); const fail=m=>{console.error('STOP: '+m);process.exit(1)};
const sub=(a,b,n=1)=>{const c=s.split(a).length-1; if(c!==n)fail(`expected ${n}, found ${c}: ${a.slice(0,80)}`); s=s.split(a).join(b)};
const between=(a,b,t)=>{const i=s.indexOf(a),j=s.indexOf(b); if(i<0||j<i||s.split(a).length!==2||s.split(b).length!==2)fail('block '+a); s=s.slice(0,i)+t+s.slice(j)};
const OLD='Printable classroom Valentine cards with 12 friendly puns, eight to a sheet, in color or to color in. Class name list and bag labels too. Letter and A4.';
const NEW='Printable classroom Valentine cards with 12 friendly puns and a puzzle on every back, in color or to color in. Type your name once. Letter and A4.';
sub(OLD,NEW,3);
sub('"offers": {"@type": "Offer", "price": "4.00", "priceCurrency": "USD",','"offers": {"@type": "AggregateOffer", "lowPrice": "0.00", "highPrice": "8.00", "offerCount": 3, "priceCurrency": "USD",');
sub(G+'jhhxsm',G+'printable-valentines-day-cards',3);
sub('Two sheets of card stock make 16 Valentines.','Six sheets of card stock make 24 fold-over Valentines.');
sub('<p class="note"> Instant download.','<p class="note">Free sample, Core $4, Pro $8. Instant download.');
sub('<dt>Per sheet</dt><dd>8 cards</dd>','<dt>Per sheet</dt><dd>4 fold-over cards</dd>');
sub('<dd>PDF, 7 pages in each size</dd>','<dd>PDF, 34 pages (Pro 46)</dd>');
between('<h2>How many sheets do you need?</h2>','<h2>Color version or color-in version?</h2>',`<p>The pictures on this page show an earlier design. <a href="${G}printable-valentines-day-cards" rel="noopener">The Gumroad page</a> has pictures of the current cards.</p>
<h2>How many sheets do you need?</h2>
<p>There are four fold-over cards on a page, with a maze, a word search or a quick game on the back of each. So:</p>
<ul><li>up to 12 classmates: 3 sheets</li><li>up to 24: 6 sheets</li><li>up to 32: 8 sheets</li></ul>
<p>Add one card for the teacher and one for the child who joined last week. The same 12 cards also come as quick flat cards, 3.75 by 2.75 inches, with no folding.</p>
<h2>What is in each version</h2>
<ul><li><strong>Free sample, $0:</strong> 7 pages with 4 of the cards in color and to color in, the class list and the 4 labels.</li><li><strong>Core, $4:</strong> 34 pages with the 12 fold-over cards in color and to color in, the 12 flat cards, picture bingo with 30 different cards and caller cards, a word search and a word scramble with answers, a class list for 30 names, 4 bag labels, a card swap plan and a party sign-up sheet.</li><li><strong>Pro, $8:</strong> 46 pages with everything in Core, 12 more designs, 8 cards from the teacher, 12 candy-free treat tags, a note to families and an ink-saving copy of every page.</li></ul>
`);
sub('The color sheets are for a busy weeknight: print, cut, sign, done.','The color sheets are for a busy weeknight: print, cut, fold, sign, done.');
sub('<strong>Weekend before:</strong> print, cut, and write','<strong>Weekend before:</strong> print, cut, fold and glue, and write');
between('<li>Cut the long lines first','</ul>\n<h2>Questions</h2>',`<li>Print at 100%, cut on the dashes, fold down the middle and glue the halves back to back.</li><li>Type your name on one From line in the free Adobe Acrobat Reader and it fills in on all the cards. Or print them blank and let the kids sign.</li>`);
const qa=[['Which jokes are on the cards?','Twelve friendly puns about friendship, not romance, with a bee, a strawberry, a space cat, a raccoon with a guitar, an owl and more.'],['Can I type the names in?','Yes. Type your name once in the free Adobe Acrobat Reader and it fills in on all the cards. Or print them blank and let the kids sign.'],['May I print them for my whole class?',"Yes, for your own class or your own children, as many copies as you like. Please don't pass the file itself around."],["What if it isn't what I needed?",'Email hello@tesseraloft.com within 30 days for a refund.']];
const e=t=>t.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/'/g,'&#x27;');
between('<h3>Which jokes are on the cards?</h3>','\n<div class="buy-row end">',qa.map(([q,a])=>`<h3>${e(q)}</h3><p>${e(a)}</p>`).join(''));
const m=s.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/); const j=JSON.parse(m[1]);
const faq=j['@graph'].find(x=>x['@type']==='FAQPage'); if(!faq)fail('faq');
faq.mainEntity=qa.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}));
s=s.replace(m[0],()=>`<script type="application/ld+json">${JSON.stringify(j).replace(/</g,'\\u003c')}</script>`);
let sm=fs.readFileSync('public/sitemap.xml','utf8'); const r=/(<loc>https:\/\/www\.tesseraloft\.com\/classroom-valentine-cards-printable<\/loc><lastmod>)[0-9-]+/; if(!r.test(sm))fail('sitemap'); sm=sm.replace(r,'$1'+D);
fs.mkdirSync('_backup',{recursive:true}); if(!fs.existsSync('_backup/valentine-cards-2026-12-23.html'))fs.copyFileSync(F,'_backup/valentine-cards-2026-12-23.html');
fs.writeFileSync(F,s); fs.writeFileSync('public/sitemap.xml',sm); console.log('DONE valentine cards facts '+Buffer.byteLength(s));
