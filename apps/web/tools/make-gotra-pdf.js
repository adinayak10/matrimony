'use strict';
// Builds public/docs/banjara-gotra-list.pdf from the live gotra and clan lists.
//   API_URL=http://127.0.0.1:4002 CHROME=/path/to/chrome node tools/make-gotra-pdf.js
// Run again and commit the file whenever gotras are added or renamed.

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { surnameRows } = require('../utils/gotraSurnames');

const API = process.env.API_URL || 'http://127.0.0.1:4002';
const OUT = path.join(__dirname, '..', 'public', 'docs', 'banjara-gotra-list.pdf');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const font = (f) => `data:font/woff2;base64,${fs.readFileSync(path.join(__dirname, '..', 'public', 'fonts', f)).toString('base64')}`;
const list = async (url, opts) => (await (await fetch(API + url, opts)).json()).data;

(async () => {
  const gotras = (await list('/api/fetchGotraList', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' }))
    .filter((g) => g && g.name).sort((a, b) => a.name.localeCompare(b.name));
  const clans = (await list('/api/fetchClanList')).sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));
  const of = (c) => gotras.filter((g) => g.clan && String(g.clan._id) === String(c._id));
  const other = gotras.filter((g) => !g.clan);
  const col = (title, names) => `<section><h2>${esc(title)} <small>${names.length}</small></h2><ul>${names.map((g) => `<li>${esc(g.name)}</li>`).join('')}</ul></section>`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Banjara Gotra List – ${gotras.length} Gothrams, Surnames and Clans</title><style>
@font-face{font-family:P;font-weight:400;src:url(${font('poppins-latin-400-normal.woff2')})}
@font-face{font-family:P;font-weight:600;src:url(${font('poppins-latin-600-normal.woff2')})}
@page{size:A4;margin:13mm 12mm}
*{box-sizing:border-box}body{font:400 9.5pt/1.5 P,sans-serif;color:#2b1a0d;margin:0}
h1{font-size:19pt;line-height:1.25;margin:0 0 4px;color:#3b1000}p{margin:0 0 8px}
h2{font-size:11.5pt;margin:8px 0 3px;color:#8a4300;border-bottom:1.5px solid #f6af04;padding-bottom:2px;break-after:avoid}small{font-weight:400;color:#6b5846}
ul{list-style:none;margin:0;padding:0;columns:5;column-gap:12px}li{break-inside:avoid;font-size:8.8pt;line-height:1.36}
.pb{break-before:page}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:4px 8px;border-bottom:1px solid #ead9bb;vertical-align:top;font-size:9pt}thead{display:table-header-group}thead th{background:#3b1000;color:#fff}tr{break-inside:avoid}
.note{font-size:8.5pt;color:#5a4938}</style></head><body>
<h1>Banjara Gotra List: ${gotras.length} gotras by clan</h1>
<p>Gotra, gothram, jath, and jaath are different words for the same thing. You take your gotra from your father, and you do not marry within it.</p>
${clans.map((c) => col(c.displayName || c.name, of(c))).join('')}
${col('Gotras with no confirmed clan yet', other)}
<h1 class="pb">Banjara surnames and other spellings</h1>
<table><thead><tr><th>Surname</th><th>Other spellings</th><th>Clan</th><th>Gotra</th></tr></thead><tbody>
${surnameRows(gotras, clans).map((r) => `<tr><th scope="row">${esc(r.surname)}</th><td>${esc(r.variants.join(', ') || '–')}</td><td>${esc(r.clan)}</td><td>${r.isClan ? 'Clan name' : esc(r.gotra)}</td></tr>`).join('')}
</tbody></table>
<p class="note" style="margin-top:10px">Compiled by BanjaraMatch from community websites, community records, and names shared by families. There is no official government list of Banjara gotras. Spellings and clan groupings differ between regions, so confirm with family elders before a match. Reviewed ${new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}. Latest version: www.banjaramatch.com/banjara-gotra-list</p>
</body></html>`;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gotra-pdf-'));
  try {
    const src = path.join(dir, 'list.html');
    fs.writeFileSync(src, html);
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    execFileSync(process.env.CHROME || 'google-chrome', ['--headless', '--no-sandbox', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${OUT}`, 'file://' + src], { stdio: 'ignore', timeout: 60000 });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
  console.log(`${OUT}: ${gotras.length} gotras, ${Math.round(fs.statSync(OUT).size / 1024)} KB`);
})().catch((err) => { console.error(err); process.exit(1); });
