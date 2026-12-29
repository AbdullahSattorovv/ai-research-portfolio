import { useState } from 'react';
import data from '../data/portfolio.json';
import { search } from '../lib/search';
import { similarity } from '../lib/similarity';
import ProjectCard from './ProjectCard';

const docs = data.portfolio;
const sim = similarity(docs);
const max = Math.max(...sim.flatMap((row, i) => row.filter((_, j) => i !== j)));
const at = docs.map((_, i) => {
  const a = (i / docs.length) * 2 * Math.PI - Math.PI / 2;
  return [260 + 130 * Math.cos(a), 180 + 130 * Math.sin(a)];
});
const name = (p) => p.title.split(':')[0];
const examples = ['How do you handle uncertainty?', 'Can you detect data drift?', 'Have you studied transformers?'];

export default function Ask() {
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState(null);
  const hits = search(docs, query);
  const top = hits[0]?.score;
  const selected = picked ?? (hits.length ? docs.indexOf(hits[0].doc) : 0);
  const ask = (q) => { setQuery(q); setPicked(null); };

  return (
    <>
      <h1>Ask about my research</h1>
      <p className="lead">Answers are retrieved from my project notes in your browser. No language model writes them, so nothing is made up.</p>
      <input type="search" aria-label="Your question" placeholder="How do you test robustness?" value={query} onChange={(e) => ask(e.target.value)} />
      <div className="controls" role="group" aria-label="Example questions">
        {examples.map((q) => <button key={q} aria-pressed={q === query} onClick={() => ask(q)}>{q}</button>)}
      </div>
      <div className="explorer">
        <svg viewBox="0 0 520 360" role="group" aria-label="Project similarity map">
          {sim.flatMap((row, i) => row.map((s, j) => j > i && s > 0 && (
            <line key={`${i}-${j}`} x1={at[i][0]} y1={at[i][1]} x2={at[j][0]} y2={at[j][1]}
              className={i === selected || j === selected ? 'on' : ''} style={{ strokeWidth: 0.5 + (5 * s) / max }} />
          )))}
          {docs.map((p, i) => {
            const score = hits.find((h) => h.doc === p)?.score || 0;
            return (
              <g key={p.url} role="button" tabIndex="0" aria-label={`Select ${name(p)}`} aria-pressed={i === selected}
                onClick={() => setPicked(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPicked(i); } }}>
                <circle cx={at[i][0]} cy={at[i][1]} r={top ? 8 + (12 * score) / top : 11} />
                <text x={at[i][0]} y={at[i][1] + (at[i][1] < 180 ? -26 : 34)}>{name(p)}</text>
              </g>
            );
          })}
        </svg>
        <div role="status" key={selected + query} className="answer">
          {query.trim() && !hits.length
            ? <p>My project notes do not cover that. Try calibration, drift or reinforcement learning.</p>
            : <ProjectCard p={docs[selected]} />}
        </div>
      </div>
      <p>Line thickness shows TF-IDF cosine similarity between project notes. Circle size shows BM25 relevance to your question. Select a circle to read that project.</p>
    </>
  );
}
