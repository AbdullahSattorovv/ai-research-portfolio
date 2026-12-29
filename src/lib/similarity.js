// TF-IDF vectors and cosine similarity between project descriptions.
import { tokenize } from './search';

export function similarity(docs) {
  const toks = docs.map((d) => tokenize([d.title, d.description, d.result, d.tags].join(' ')));
  const df = {};
  toks.forEach((t) => new Set(t).forEach((w) => { df[w] = (df[w] || 0) + 1; }));
  const vecs = toks.map((t) => {
    const v = {};
    t.forEach((w) => { v[w] = (v[w] || 0) + Math.log((1 + docs.length) / (1 + df[w])); });
    const norm = Math.hypot(...Object.values(v)) || 1;
    Object.keys(v).forEach((w) => { v[w] /= norm; });
    return v;
  });
  return vecs.map((a) => vecs.map((b) => Object.keys(a).reduce((s, w) => s + a[w] * (b[w] || 0), 0)));
}
