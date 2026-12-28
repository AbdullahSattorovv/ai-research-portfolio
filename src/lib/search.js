// Okapi BM25 ranking, entirely client-side.
export const tokenize = (s) => (s.toLowerCase().match(/[a-z0-9]+/g) || []).filter((w) => w.length > 1);

export function search(docs, query, k1 = 1.5, b = 0.75) {
  const toks = docs.map((d) => tokenize([d.title, d.description].join(' ')));
  const avg = toks.reduce((a, t) => a + t.length, 0) / docs.length;
  const terms = [...new Set(tokenize(query))];
  return docs
    .map((doc, i) => {
      let score = 0;
      for (const q of terms) {
        const df = toks.filter((t) => t.some((w) => w.startsWith(q))).length;
        const tf = toks[i].filter((w) => w.startsWith(q)).length;
        if (!tf) continue;
        const idf = Math.log(1 + (docs.length - df + 0.5) / (df + 0.5));
        score += (idf * tf * (k1 + 1)) / (tf + k1 * (1 - b + (b * toks[i].length) / avg));
      }
      return { doc, score };
    })
    .filter((r) => r.score > 0)
    .sort((a, b2) => b2.score - a.score);
}
