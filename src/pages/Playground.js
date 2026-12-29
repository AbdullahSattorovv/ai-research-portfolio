import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { dataset, createNet, trainEpoch, accuracy, predict, loss } from '../lib/mlp';

const SIZES = [2, 8, 8, 1];
const node = (l, i) => [20 + l * 80, 90 + (i - (SIZES[l] - 1) / 2) * 22];
const BLUE = [92, 120, 255], AMBER = [255, 170, 40], BASE = [16, 25, 66];

export default function Playground() {
  const [kind, setKind] = useState('spiral');
  const [brush, setBrush] = useState(1);
  const [run, setRun] = useState(() => !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const [view, setView] = useState({ epoch: 0, acc: 0, loss: 0, history: [], weights: [] });
  const canvas = useRef(null), model = useRef(null);

  const draw = useCallback(() => {
    const m = model.current;
    const current = loss(m.net, m.data);
    m.history.push(current);
    if (m.history.length > 320) m.history.shift();
    setView({
      epoch: m.epoch, acc: accuracy(m.net, m.data), loss: current, history: [...m.history],
      weights: m.net.map((layer) => layer.map((n) => n.w.slice(0, -1))),
    });
    const g = canvas.current?.getContext?.('2d');
    if (!g) return;
    for (let i = 0; i < 50; i++) for (let j = 0; j < 50; j++) {
      const p = predict(m.net, [i / 25 - 0.98, j / 25 - 0.98]);
      const to = p > 0.5 ? AMBER : BLUE, a = Math.abs(p - 0.5) * 1.1;
      g.fillStyle = `rgb(${BASE.map((c, k) => Math.round(c + (to[k] - c) * a)).join(',')})`;
      g.fillRect(i * 8, j * 8, 8, 8);
    }
    m.data.forEach(({ x, y }) => {
      g.beginPath();
      g.arc((x[0] + 1) * 200, (x[1] + 1) * 200, 4.5, 0, 7);
      g.fillStyle = `rgb(${(y ? AMBER : BLUE).join(',')})`;
      g.strokeStyle = '#fff';
      g.lineWidth = 1.5;
      g.fill();
      g.stroke();
    });
  }, []);

  const reset = useCallback(() => {
    model.current = { net: createNet(), data: dataset(kind), epoch: 0, history: [] };
    draw();
  }, [kind, draw]);

  useEffect(reset, [reset]);

  useEffect(() => {
    if (!run) return undefined;
    let id;
    const step = () => {
      const m = model.current;
      for (let i = 0; i < 3; i++) trainEpoch(m.net, m.data);
      m.epoch += 3;
      draw();
      if (m.epoch < 900) id = requestAnimationFrame(step);
      else setRun(false);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [run, kind, draw]);

  const addPoint = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = [((e.clientX - box.left) / box.width) * 2 - 1, ((e.clientY - box.top) / box.height) * 2 - 1];
    model.current.data.push({ x, y: brush });
    model.current.epoch = 0;
    draw();
    setRun(true);
  };

  const top = Math.max(0.7, ...view.history);
  const curve = view.history.map((v, i) => `${(i / Math.max(1, view.history.length - 1)) * 300},${58 - (v / top) * 54}`).join(' ');

  return (
    <figure className="instrument">
      <div className="screens">
        <canvas ref={canvas} width="400" height="400" onClick={addPoint} role="img" aria-label="Decision boundary of a neural network during training. Click to add a training point." />
        <svg viewBox="0 0 280 180" role="img" aria-label="Network weights. Line colour shows sign, thickness shows size.">
          {view.weights.map((layer, l) => layer.map((ws, j) => ws.map((w, i) => {
            const [x1, y1] = node(l, i), [x2, y2] = node(l + 1, j);
            return <line key={`${l}-${i}-${j}`} x1={x1} y1={y1} x2={x2} y2={y2} className={w > 0 ? 'pos' : 'neg'}
              strokeWidth={Math.min(3, Math.abs(w) * 0.6)} />;
          })))}
          {SIZES.map((n, l) => Array.from({ length: n }, (_, i) => (
            <circle key={`${l}-${i}`} cx={node(l, i)[0]} cy={node(l, i)[1]} r="5" />
          )))}
        </svg>
      </div>
      <svg className="curve" viewBox="0 0 300 60" preserveAspectRatio="none" role="img" aria-label="Training loss over time">
        <polyline points={curve} />
      </svg>
      <figcaption>
        Epoch {view.epoch}, loss {view.loss.toFixed(3)}, accuracy {(view.acc * 100).toFixed(1)}%.
        This 2-8-8-1 network is written from scratch and training in your browser. Click the plot to add a point.
      </figcaption>
      <div className="controls">
        {['spiral', 'rings', 'quadrants'].map((k) => (
          <button key={k} aria-pressed={k === kind} onClick={() => { setKind(k); setRun(true); }}>{k}</button>
        ))}
        <button onClick={() => setBrush(1 - brush)}>Adding {brush ? 'amber' : 'blue'}</button>
        <button aria-label={run ? 'Pause training' : 'Train'} onClick={() => setRun(!run)}>{run ? <Pause /> : <Play />}</button>
        <button aria-label="Restart training" onClick={() => { reset(); setRun(true); }}><RotateCcw /></button>
      </div>
    </figure>
  );
}
