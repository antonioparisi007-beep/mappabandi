/** Sceglie la prima variante di title che sta nei 60 caratteri. */
export function fitTitle(varianti: string[], max = 60): string {
  return varianti.find((v) => v.length <= max) ?? varianti[varianti.length - 1].slice(0, max - 1).trimEnd() + '…';
}

/** Taglia una description a 155 caratteri senza spezzare le parole. */
export function fitDescription(testo: string, max = 155): string {
  if (testo.length <= max) return testo;
  const cut = testo.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:.\s]+$/, '') + '…';
}

/**
 * Estrae un importo in euro da testi come "Finanziamento fino a 4 milioni di euro"
 * o "40.000 €". Restituisce null se non trova un numero affidabile.
 */
export function parseEuro(testo: string): number | null {
  const m = testo.match(/(\d{1,3}(?:\.\d{3})*(?:,\d+)?|\d+(?:,\d+)?)\s*(miliardi|milioni|mila)?\s*(?:di\s+)?(?:€|euro)/i);
  if (!m) return null;
  const n = parseFloat(m[1].replace(/\./g, '').replace(',', '.'));
  const mult = { miliardi: 1e9, milioni: 1e6, mila: 1e3 }[(m[2] ?? '').toLowerCase() as 'milioni'] ?? 1;
  const v = n * mult;
  return Number.isFinite(v) && v > 0 ? v : null;
}
