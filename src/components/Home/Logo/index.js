import './index.scss';

const layers = [3, 5, 5, 2];
const nodes = layers.map((n, l) =>
  Array.from({ length: n }, (_, i) => ({ x: 40 + l * 107, y: 200 + (i - (n - 1) / 2) * 70 }))
);
const edges = nodes.slice(1).flatMap((layer, l) =>
  nodes[l].flatMap((a) => layer.map((b) => ({ a, b, l })))
);

const Logo = () => (
  <div className="logo-container">
    <svg className="neural-net" viewBox="0 0 400 400" role="img" aria-label="Animated neural network">
      {edges.map(({ a, b, l }, i) => (
        <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y}
          style={{ animationDelay: `${l * 0.4 + (i % 5) * 0.15}s` }} />
      ))}
      {nodes.flatMap((layer, l) =>
        layer.map((p, i) => (
          <circle key={`${l}-${i}`} cx={p.x} cy={p.y} r="11"
            style={{ animationDelay: `${l * 0.4}s` }} />
        ))
      )}
    </svg>
  </div>
);

export default Logo;
