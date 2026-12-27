// Put a card for each product that has none on its collection page, BEFORE "fix.mjs sync" (which fills the card and the page's item list).
// Run from the EZsite project root: node <dir>/add-cards.mjs        Running it twice adds nothing.
import fs from 'fs';
const stop=m=>{console.error('STOP '+m);process.exit(1)};
const PLAN=[
  ['teacher-and-classroom-printables','Practice and activities for kids',['fveotz','cepmvm','tehse']],
  ['party-games-and-family-printables','Family nights, trips and keepsakes',['qzodqz']]];
const all=fs.readdirSync('public').filter(f=>f.endsWith('.html')).map(f=>fs.readFileSync('public/'+f,'utf8')).join('');
const out={};
for(const [page,head,keys] of PLAN){
  const f=`public/${page}.html`, s=fs.readFileSync(f,'utf8');
  const add=keys.filter(k=>!all.includes(`class="rel" href="https://tesseraloft.gumroad.com/l/${k}"`));
  if(!add.length){console.log(page,'nothing to add');continue}
  const h=s.indexOf(`>${head}</h2>`); if(h<0)stop(page+': heading not found');
  const end=s.indexOf('</a>\n</div>',h), next=s.indexOf('<h2',h+1); if(end<0||(next>0&&end>next))stop(page+': end of the section not found');
  const at=end+'</a>\n'.length;
  out[f]=s.slice(0,at)+add.map(k=>`<a class="rel" href="https://tesseraloft.gumroad.com/l/${k}" rel="noopener"></a>\n`).join('')+s.slice(at);
  console.log(page,'adds',add.join(' '));
}
for(const f in out){fs.mkdirSync('_backup/cards',{recursive:true});const b='_backup/cards/'+f.replace(/\//g,'__');if(!fs.existsSync(b))fs.copyFileSync(f,b);fs.writeFileSync(f,out[f])}
console.log('DONE cards');
