import { useMemo, useState } from 'react';
import { makeData, reliability, conformal } from './lib/calibration.js';
import { search } from './lib/search.js';
import { projects } from './projects.js';

const calib = makeData(2000, 1);
const test = makeData(2000, 2);
const pct = (v) => (v * 100).toFixed(1) + '%';

function Lab() {
  const [T, setT] = useState(1);
  const [alpha, setAlpha] = useState(0.1);
  const { bins, ece } = useMemo(() => reliability(test, T), [T]);
  const c = useMemo(() => conformal(calib, test, T, alpha), [T, alpha]);
  return (
    <figure className="lab">
      <svg viewBox="0 0 100 100" role="img" aria-label={`Reliability diagram, expected calibration error ${pct(ece)}`}>
        {bins.map((b, i) => b.n > 0 && <rect key={i} x={i * 10 + 0.5} width="9" y={100 - b.acc * 100} height={b.acc * 100} />)}
        <line x1="0" y1="100" x2="100" y2="0" />
      </svg>
      <figcaption>Accuracy by confidence bin; the dashed line is perfect calibration. Synthetic 3-class data, computed live.</figcaption>
      <label>Temperature {T.toFixed(2)}
        <input type="range" min="0.5" max="4" step="0.05" value={T} onChange={(e) => setT(+e.target.value)} />
      </label>
      <label>Target coverage {Math.round((1 - alpha) * 100)}%
        <input type="range" min="70" max="99" value={Math.round((1 - alpha) * 100)} onChange={(e) => setAlpha((100 - e.target.value) / 100)} />
      </label>
      <dl>
        <div><dt>Calibration error</dt><dd>{pct(ece)}</dd></div>
        <div><dt>Test coverage</dt><dd>{pct(c.coverage)}</dd></div>
        <div><dt>Labels per set</dt><dd>{c.setSize.toFixed(2)}</dd></div>
      </dl>
    </figure>
  );
}

function Work() {
  const [q, setQ] = useState('');
  const shown = q.trim() ? search(projects, q).map((r) => r.doc) : projects;
  return (
    <section id="work">
      <h2>Selected work</h2>
      <label className="search">Search projects (BM25, runs in your browser)
        <input type="search" value={q} placeholder="Try calibration or serving" onChange={(e) => setQ(e.target.value)} />
      </label>
      {shown.length === 0 && <p>No project matches that. Try “vision” or “monitoring”.</p>}
      {shown.map((p) => (
        <article key={p.name}>
          <h3>{p.name}</h3>
          <div>
            <p>{p.summary}</p>
            <p className="muted">{p.method}</p>
            <p><a href={p.repo}>Source code</a>{p.demo && <a href={p.demo}>Live demo</a>}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

export default function App() {
  return (
    <main>
      <header>
        <div>
          <h1>Abdullah Sattorov</h1>
          <p className="role">Machine Learning Engineer and AI Researcher</p>
          <p>I work on models that know when they might be wrong: calibration, conformal prediction, dataset shift and dependable inference.</p>
          <p>Move the sliders to see an overconfident classifier become calibrated.</p>
          <nav><a href="#work">See my work</a><a href="#contact">Contact me</a></nav>
        </div>
        <Lab />
      </header>
      <Work />
      <section id="contact">
        <h2>Contact</h2>
        <p>I am open to ML engineering and AI research roles.</p>
        <nav>
          <a href="mailto:abdullahsattorovv@gmail.com">abdullahsattorovv@gmail.com</a>
          <a href="https://github.com/AbdullahSattorovv">GitHub</a>
          <a href="https://www.linkedin.com/in/abdullah-s-97ba17285">LinkedIn</a>
          <a href="https://youtube.com/@ProAIdeveloper">YouTube</a>
          <a href="https://t.me/profprogrammers">Telegram</a>
        </nav>
      </section>
    </main>
  );
}
