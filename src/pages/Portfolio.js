import { useState } from 'react';
import { ExternalLink, Github } from 'lucide-react';
import data from '../data/portfolio.json';
import { search } from '../lib/search';

export default function Portfolio() {
  const [query, setQuery] = useState('');
  const [area, setArea] = useState('All');
  const found = query.trim() ? search(data.portfolio, query).map((r) => r.doc) : data.portfolio;
  const projects = found.filter((p) => area === 'All' || p.area === area);
  const areas = ['All', ...new Set(data.portfolio.map((p) => p.area))];
  return (
    <>
      <h1>Projects</h1>
      <input type="search" aria-label="Search projects" placeholder="Search projects: try calibration or CNN" value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="controls filters" role="group" aria-label="Filter by area">
        {areas.map((a) => (
          <button key={a} aria-pressed={a === area} onClick={() => setArea(a)}>{a}</button>
        ))}
      </div>
      {projects.length === 0 && <p>No project matches. Try a shorter word or choose All.</p>}
      <div className="grid">
        {projects.map((p) => (
          <article className="card" key={p.url}>
            <img src={process.env.PUBLIC_URL + p.cover} alt={p.title} />
            <h2>{p.title}</h2>
            <p>{p.description}</p>
            {p.result && <p className="result">{p.result}<small>{p.note}</small></p>}
            <div className="actions">
              <a href={p.url} target="_blank" rel="noreferrer"><Github className="icon" aria-hidden="true" />Code</a>
              {p.demo && <a href={p.demo} target="_blank" rel="noreferrer"><ExternalLink className="icon" aria-hidden="true" />Live demo</a>}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
