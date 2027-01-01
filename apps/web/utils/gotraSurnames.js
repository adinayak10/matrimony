'use strict';
// Rows for "Banjara caste and surname list" on /banjara-gotra-list and its PDF.
// Everything comes from the gotra and clan records; nothing is typed in here
// except which names families search for most, which only sets the order.

const FIRST = ['banoth', 'bhukya', 'ramavath', 'mudavath', 'devsoth', 'lakavath', 'vankdoth', 'vislavat', 'rathod', 'chavan', 'pawar', 'jadhav'];
const anchorOf = (name) => String(name).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const uniq = (names, skip) => {
  const seen = new Set(skip.map((s) => s.toLowerCase()));
  return names.filter((n) => n && !seen.has(n.toLowerCase()) && seen.add(n.toLowerCase()));
};

function surnameRows(gotras, clans) {
  const rows = [];
  const clanNames = new Set(clans.map((c) => c.name.toLowerCase()));
  for (const c of clans) {
    const alt = (c.alternateNames || []).filter((n) => !/\bgor\b/i.test(n));
    // Bhukya is how many Rathod families write their surname: its own row.
    const own = c.name === 'Rathod' ? alt.filter((n) => /^bhuk/i.test(n)) : [];
    rows.push({ surname: c.name, variants: uniq(alt.filter((n) => !own.includes(n)), [c.name]), clan: c.name, gotra: '', isClan: true });
    if (own.length) rows.push({ surname: own[0], variants: uniq(own, [own[0]]), clan: c.name, gotra: '', isClan: true });
  }
  for (const g of gotras) {
    if (!g.clan || clanNames.has(g.name.toLowerCase())) continue;
    const alts = g.alternateNames || [];
    if (alts.some((n) => clanNames.has(n.toLowerCase()))) continue; // "Jaadhav" is the clan row
    const key = g.name.toLowerCase();
    if (!alts.length && !FIRST.includes(key)) continue;
    rows.push({ surname: g.name, variants: uniq(alts, [g.name]), clan: g.clan.name, gotra: g.name, isClan: false });
  }
  const rank = (r) => { const i = FIRST.indexOf(r.surname.toLowerCase()); return i === -1 ? FIRST.length : i; };
  rows.sort((a, b) => rank(a) - rank(b) || a.surname.localeCompare(b.surname));
  return rows.map((r) => ({ ...r, id: anchorOf(r.surname), aliasIds: uniq(r.variants.map(anchorOf), [anchorOf(r.surname)]) }));
}

module.exports = { surnameRows, anchorOf };
