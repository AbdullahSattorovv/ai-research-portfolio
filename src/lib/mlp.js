// A tiny 2-8-8-1 multilayer perceptron with tanh units, trained by SGD with momentum.
import { rng } from './calibration';

export function dataset(kind, n = 200, seed = 7) {
  const r = rng(seed);
  return Array.from({ length: n }, (_, i) => {
    const y = i % 2;
    const noise = () => (r() - 0.5) * 0.12;
    if (kind === 'spiral') {
      const t = (i / n) * 0.9 + 0.08, a = t * 9 + y * Math.PI;
      return { x: [t * Math.cos(a) + noise() / 2, t * Math.sin(a) + noise() / 2], y };
    }
    if (kind === 'rings') {
      const a = r() * 2 * Math.PI, d = y ? 0.35 : 0.8;
      return { x: [d * Math.cos(a) + noise(), d * Math.sin(a) + noise()], y };
    }
    const x = [r() * 1.8 - 0.9, r() * 1.8 - 0.9];
    return { x, y: x[0] * x[1] > 0 ? 1 : 0 };
  });
}

export function createNet(seed = 1, sizes = [2, 8, 8, 1]) {
  const r = rng(seed);
  return sizes.slice(1).map((out, l) => Array.from({ length: out }, () => {
    const w = Array.from({ length: sizes[l] + 1 }, () => (r() - 0.5) * 2);
    return { w, v: w.map(() => 0) };
  }));
}

function forward(net, x) {
  const acts = [x];
  net.forEach((layer, l) => acts.push(layer.map(({ w }) => {
    const z = acts[l].reduce((s, a, i) => s + a * w[i], w[w.length - 1]);
    return l === net.length - 1 ? 1 / (1 + Math.exp(-z)) : Math.tanh(z);
  })));
  return acts;
}

export const predict = (net, x) => forward(net, x)[net.length][0];

export function trainEpoch(net, data, lr = 0.03, momentum = 0.9) {
  // Visit points in a scrambled but fixed order (73 is coprime with the data size).
  for (let k = 0; k < data.length; k++) {
    const { x, y } = data[(k * 73) % data.length];
    const acts = forward(net, x);
    let delta = [acts[net.length][0] - y];
    for (let l = net.length - 1; l >= 0; l--) {
      const d = delta;
      const prev = acts[l].map((a, i) =>
        (1 - a * a) * net[l].reduce((s, n, j) => s + n.w[i] * d[j], 0));
      net[l].forEach((n, j) => n.w.forEach((_, i) => {
        n.v[i] = momentum * n.v[i] - lr * (1 - momentum) * d[j] * (i < acts[l].length ? acts[l][i] : 1);
        n.w[i] += n.v[i] * 3;
      }));
      delta = prev;
    }
  }
}

export const accuracy = (net, data) =>
  data.filter((d) => (predict(net, d.x) > 0.5) === (d.y === 1)).length / data.length;

// Mean binary cross-entropy, clipped so a confident mistake stays finite.
export const loss = (net, data) =>
  data.reduce((sum, { x, y }) => {
    const p = Math.min(1 - 1e-7, Math.max(1e-7, predict(net, x)));
    return sum - (y ? Math.log(p) : Math.log(1 - p));
  }, 0) / data.length;
