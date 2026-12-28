// Temperature scaling, ECE and split conformal prediction on synthetic 3-class data.
export function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function softmax(logits, T = 1) {
  const max = Math.max(...logits);
  const e = logits.map((v) => Math.exp((v - max) / T));
  const sum = e.reduce((a, b) => a + b, 0);
  return e.map((v) => v / sum);
}

// Labels are drawn from the true logits; the "model" reports them scaled up,
// so it is overconfident by a known factor.
export function makeData(n, seed, overconfidence = 2.2) {
  const r = rng(seed);
  return Array.from({ length: n }, () => {
    const z = [0, 1, 2].map(() => r() * 4 - 2);
    const p = softmax(z);
    const u = r();
    const label = u < p[0] ? 0 : u < p[0] + p[1] ? 1 : 2;
    return { logits: z.map((v) => v * overconfidence), label };
  });
}

export function reliability(data, T, nBins = 10) {
  const bins = Array.from({ length: nBins }, () => ({ n: 0, conf: 0, acc: 0 }));
  for (const { logits, label } of data) {
    const p = softmax(logits, T);
    const conf = Math.max(...p);
    const b = bins[Math.min(nBins - 1, Math.floor(conf * nBins))];
    b.n += 1;
    b.conf += conf;
    b.acc += p.indexOf(conf) === label ? 1 : 0;
  }
  let ece = 0;
  for (const b of bins) {
    if (!b.n) continue;
    ece += Math.abs(b.acc - b.conf) / data.length;
    b.conf /= b.n;
    b.acc /= b.n;
  }
  return { bins, ece };
}

export function conformal(calib, test, T, alpha) {
  const scores = calib.map((d) => 1 - softmax(d.logits, T)[d.label]).sort((a, b) => a - b);
  const k = Math.ceil((scores.length + 1) * (1 - alpha));
  const q = k > scores.length ? 1 : scores[k - 1];
  let covered = 0;
  let size = 0;
  for (const d of test) {
    const p = softmax(d.logits, T);
    covered += 1 - p[d.label] <= q ? 1 : 0;
    size += p.filter((v) => 1 - v <= q).length;
  }
  return { coverage: covered / test.length, setSize: size / test.length };
}
