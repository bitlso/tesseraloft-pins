// Stops Cloudflare from hiding e-mail addresses: wraps the body of every page that shows one
// in <!--email_off--> ... <!--/email_off-->. Safe to run again. Run from the project root.
const fs = require('fs'), path = require('path');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e =>
  e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
const done = [], skipped = [], nobody = [];
for (const f of ['index.html', ...walk('public')]) {
  const s = fs.readFileSync(f, 'utf8');
  if (!/mailto:|[\w.+-]+@(tesseraloft|slatehand|honeytilegames)\.com/.test(s)) continue;
  if (s.includes('<!--email_off-->')) { skipped.push(f); continue; }
  const open = s.match(/<body\b[^>]*>/i), close = s.toLowerCase().lastIndexOf('</body>');
  if (!open || close < 0) { nobody.push(f); continue; }
  const a = open.index + open[0].length;
  fs.writeFileSync(f, s.slice(0, a) + '<!--email_off-->' + s.slice(a, close) + '<!--/email_off-->' + s.slice(close));
  done.push(f);
}
console.log('wrapped ' + done.length + ':\n' + done.join('\n'));
console.log('already done ' + skipped.length + '; no body tag: ' + (nobody.join(', ') || 'none'));
