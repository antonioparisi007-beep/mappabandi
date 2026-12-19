#!/usr/bin/env node
/**
 * Report di verifica delle schede: elenca bozze, campi "Da verificare" e problemi bloccanti.
 * Uso: npm run verifica-bandi
 * Esce con codice 1 se una scheda segnata come verificata non è pubblicabile.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const DIR = 'src/content/bandi';
const OBBLIGATORI = ['titolo', 'slug', 'ente', 'livello', 'stato', 'modalita', 'forma_aiuto', 'beneficiari', 'territori', 'link_ufficiale', 'link_atto', 'ultima_verifica'];
let bloccanti = 0;

const files = readdirSync(DIR).filter((f) => f.endsWith('.md'));
const righe = [];
for (const f of files) {
  const raw = readFileSync(join(DIR, f), 'utf8');
  const fm = raw.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  const get = (k) => fm.match(new RegExp(`^${k}:\\s*(.*)$`, 'm'))?.[1]?.trim().replace(/^"|"$/g, '') ?? '';
  const verificato = !['', 'null', '~'].includes(get('verificato_da')) && !get('verificato_da').startsWith('[');
  const dvCampi = fm.split('\n').filter((l) => l.includes('Da verificare')).map((l) => l.split(':')[0].trim());
  const dvTesto = (raw.slice(fm.length).match(/Da verificare/g) ?? []).length;
  const mancanti = OBBLIGATORI.filter((k) => !get(k) && !new RegExp(`^${k}:`, 'm').test(fm));
  const problemi = [];
  if (get('slug') !== f.replace(/\.md$/, '')) problemi.push('slug diverso dal nome file');
  if (get('meta_description').length > 155) problemi.push(`meta_description di ${get('meta_description').length} caratteri (max 155)`);
  if (mancanti.length) problemi.push(`campi mancanti: ${mancanti.join(', ')}`);
  if (verificato && (get('link_ufficiale') === 'Da verificare' || get('link_atto') === 'Da verificare')) problemi.push('verificata ma senza link ufficiale/atto');
  const giorni = Math.round((Date.now() - new Date(get('ultima_verifica')).getTime()) / 864e5);
  if (verificato && giorni > 30 && ['aperto', 'in-scadenza', 'in-arrivo'].includes(get('stato'))) problemi.push(`ultima verifica ${giorni} giorni fa: ricontrollare`);
  if (problemi.some((p) => p.startsWith('meta_description')) || (verificato && problemi.some((p) => !p.startsWith('ultima')))) bloccanti++;
  righe.push({ f, stato: get('stato'), verificato, dvCampi, dvTesto, problemi });
}

console.log(`\nSchede: ${files.length} · verificate: ${righe.filter((r) => r.verificato).length} · bozze: ${righe.filter((r) => !r.verificato).length}\n`);
for (const r of righe) {
  console.log(`${r.verificato ? '✔ VERIFICATA' : '✎ BOZZA     '}  ${r.f}  [${r.stato}]`);
  if (r.dvCampi.length) console.log(`     campi "Da verificare": ${r.dvCampi.join(', ')}`);
  if (r.dvTesto) console.log(`     "Da verificare" nel testo: ${r.dvTesto}`);
  r.problemi.forEach((p) => console.log(`     ⚠ ${p}`));
}
console.log('');
if (bloccanti) {
  console.error(`${bloccanti} schede verificate non sono pubblicabili.`);
  process.exit(1);
}
