import { useState } from 'react';
import data from '../data/portfolio.json';
import { search } from '../lib/search';
import ProjectCard from './ProjectCard';

const examples = ['How do you handle uncertainty?', 'Reinforcement learning', 'Robustness to noise', 'Computer vision'];

export default function Portfolio() {
  const [query, setQuery] = useState('');
  const [area, setArea] = useState('All');
  const ranked = query.trim() ? search(data.portfolio, query).map((r) => r.doc) : data.portfolio;
  const projects = ranked.filter((p) => area === 'All' || p.area === area);
  return (
    <>
      <h1>Projects</h1>
      <p className="lead">Ask a question or type a topic. Projects are ranked in your browser with BM25 retrieval.</p>
      <input type="search" aria-label="Search projects" placeholder="Which project deals with data drift?" value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="controls" role="group" aria-label="Filter by area">
        {['All', 'Reliability', 'Interpretability', 'Agents', 'Vision'].map((a) => <button key={a} aria-pressed={a === area} onClick={() => setArea(a)}>{a}</button>)}
      </div>
      <div className="controls" role="group" aria-label="Example questions">
        {examples.map((q) => <button key={q} aria-pressed={q === query} onClick={() => setQuery(q)}>{q}</button>)}
      </div>
      <p role="status">{projects.length === 0 ? 'No project matches that. Try a topic such as calibration.' : `Showing ${projects.length} of ${data.portfolio.length} projects`}</p>
      {projects.map((p) => <ProjectCard key={p.url} p={p} />)}
    </>
  );
}
