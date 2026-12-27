// Store cards, addresses and prices, 27 Dec 2026. No product page is touched. Run from the EZsite project root: node <dir>/apply.mjs
import fs from 'fs'; import path from 'path'; import {fileURLToPath} from 'url'; import {execFileSync} from 'child_process';
const DIR=path.dirname(fileURLToPath(import.meta.url)), BK='_backup/sync-2026-12-27', D='2026-12-27';
const stop=m=>{console.error('STOP '+m);process.exit(1)};
const C=['planners-and-spreadsheets','video-overlays','vj-loops-and-backgrounds','colouring-and-maths-worksheets','holiday-printables','pixel-fonts','craft-and-pattern-files','teacher-and-classroom-printables','party-games-and-family-printables'].map(n=>`public/${n}.html`);
const files=C.concat('public/static/shelf-live.js','public/static/site.js','public/sitemap.xml');
const before={}; fs.mkdirSync(BK,{recursive:true});
for(const f of files){before[f]=fs.readFileSync(f,'utf8');const t=path.join(BK,f.replace(/\//g,'__'));if(!fs.existsSync(t))fs.writeFileSync(t,before[f])}
const run=(...a)=>{try{process.stdout.write(execFileSync('node',a,{stdio:'pipe'}).toString())}catch(e){for(const f of files)fs.writeFileSync(f,before[f]);stop(a.join(' ')+' (files put back): '+String(e.stderr||e.message))}};
run(path.join(DIR,'add-cards.mjs'));
run(path.join(DIR,'fix.mjs'),'sync');
let sm=fs.readFileSync('public/sitemap.xml','utf8'); let changed=0;
for(const f of C)if(fs.readFileSync(f,'utf8')!==before[f]){changed++;const u='https://www.tesseraloft.com/'+f.slice(7);
  sm=sm.replace(new RegExp('(<loc>'+u.replace(/\./g,'\\.')+'</loc><lastmod>)[0-9-]+'),'$1'+D);
  console.log(f,'cards',(fs.readFileSync(f,'utf8').match(/<a class="rel" /g)||[]).length)}
fs.writeFileSync('public/sitemap.xml',sm);
console.log('DONE sync, pages changed',changed);
