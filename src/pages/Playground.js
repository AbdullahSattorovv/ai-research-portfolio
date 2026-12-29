import { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { dataset, createNet, trainEpoch, accuracy, predict } from '../lib/mlp';

export default function Playground() {
  const [kind, setKind] = useState('spiral');
  const [run, setRun] = useState(() => !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const [stats, setStats] = useState({ epoch: 0, acc: 0 });
  const canvas = useRef(null), model = useRef(null);

  const draw = useCallback(() => {
    const { net, data, epoch } = model.current;
    setStats({ epoch, acc: accuracy(net, data) });
    const g = canvas.current?.getContext?.('2d');
    if (!g) return;
    g.clearRect(0, 0, 400, 400);
    for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) {
      const p = predict(net, [i / 20 - 0.975, j / 20 - 0.975]);
      g.fillStyle = p > 0.5 ? `rgba(224,138,0,${p - 0.4})` : `rgba(58,91,230,${0.6 - p})`;
      g.fillRect(i * 10, j * 10, 10, 10);
    }
    data.forEach(({ x, y }) => {
      g.beginPath();
      g.arc((x[0] + 1) * 200, (x[1] + 1) * 200, 4, 0, 7);
      g.fillStyle = y ? '#e08a00' : '#3a5be6';
      g.strokeStyle = '#fff';
      g.fill();
      g.stroke();
    });
  }, []);

  const reset = useCallback(() => {
    model.current = { net: createNet(), data: dataset(kind), epoch: 0 };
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

  return (
    <figure className="playground">
      <canvas ref={canvas} width="400" height="400" role="img" aria-label="Decision boundary of a neural network during training" />
      <figcaption>Live demo: a small neural network learns to separate blue points from orange ones. The shading shows its current prediction. Epoch {stats.epoch}, accuracy {(stats.acc * 100).toFixed(1)}%.</figcaption>
      <div className="controls">
        {['spiral', 'rings', 'quadrants'].map((k) => (
          <button key={k} aria-pressed={k === kind} onClick={() => setKind(k)}>{k}</button>
        ))}
        <button aria-label={run ? 'Pause training' : 'Train'} onClick={() => setRun(!run)}>{run ? <Pause /> : <Play />}</button>
        <button aria-label="Restart training" onClick={() => { reset(); setRun(true); }}><RotateCcw /></button>
      </div>
    </figure>
  );
}
