// Assemble les fiches recettes (content/recettes/*.json, modifiées par l'admin)
// en un seul fichier public/recettes.json, lu par le site.
// Lancé par Netlify à chaque mise en ligne : node scripts/build.mjs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const DIR = 'content/recettes';
const lines = t => String(t ?? '').split('\n').map(l => l.trim()).filter(Boolean);
// "Pour la pâte :" (ligne courte qui finit par ":") devient un sous-titre
const withHeads = t => lines(t).map(l => l.length < 60 && /:$/.test(l) ? '## ' + l.replace(/\s*:$/, '') : l);
const day = d => {
  if (!d) return '';
  const s = String(d);
  const m = s.match(/^(\d{2})\/(\d{2})\/(\d{4})/); // au cas où la date serait au format JJ/MM/AAAA
  return m ? `${m[3]}-${m[2]}-${m[1]}` : s.slice(0, 10);
};

const out = [];
for (const f of readdirSync(DIR).filter(f => f.endsWith('.json')).sort()) {
  let d;
  try { d = JSON.parse(readFileSync(`${DIR}/${f}`, 'utf8')); }
  catch (e) { console.warn(`Fiche ignorée (illisible) : ${f}`); continue; }
  if (!d.titre) { console.warn(`Fiche ignorée (sans titre) : ${f}`); continue; }
  const places = (d.rubriques || []).map(x => String(x).split(' › ')).filter(p => p.length === 2);
  let img = d.photo || null;
  if (img && !img.startsWith('/') && !/^https?:/.test(img)) img = '/' + img;
  out.push({
    title: String(d.titre).trim(),
    slug: f.replace(/\.json$/, ''),
    date: day(d.date),
    tags: (d.mots_cles || []).map(String).map(s => s.trim()).filter(Boolean),
    intro: lines(d.intro),
    ingredients: withHeads(d.ingredients),
    steps: withHeads(d.preparation),
    places: places.length ? places : [['Plat', 'Viandes']],
    air: !!d.airfryer,
    img,
    source: d.source || '',
  });
}
out.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
writeFileSync('public/recettes.json', JSON.stringify(out));
console.log(`${out.length} recettes assemblées dans public/recettes.json`);
