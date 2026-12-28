import { Gauge, Server, Repeat } from 'lucide-react';

const areas = [
  [Gauge, 'Evaluation and uncertainty', 'Probability calibration, conformal prediction, dataset-shift detection and leakage-aware validation.'],
  [Server, 'Inference systems', 'FastAPI and ONNX Runtime services with micro-batching, backpressure, Prometheus metrics and Docker.'],
  [Repeat, 'Research practice', 'Seeded experiments, honest baselines, stated limitations and continuous integration.'],
];

export default function About() {
  return (
    <>
      <h1>About me</h1>
      <p className="lead">I build and evaluate machine learning systems with Python, PyTorch and scikit-learn, from the first experiment to a deployed service.</p>
      <div className="grid">
        {areas.map(([Icon, title, text]) => (
          <article key={title} className="card"><Icon className="icon big" aria-hidden="true" /><h2>{title}</h2><p>{text}</p></article>
        ))}
      </div>
    </>
  );
}
