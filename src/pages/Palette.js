import { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import data from '../data/portfolio.json';
import { search } from '../lib/search';

// Ctrl/Cmd+K: jump to any project by topic, using the same BM25 ranking as the projects page.
export default function Palette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const trigger = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setOpen((v) => !v); }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const close = () => { setOpen(false); setQuery(''); trigger.current?.focus(); };
  const found = query.trim() ? search(data.portfolio, query).map((r) => r.doc) : data.portfolio;

  return (
    <>
      <button ref={trigger} className="find" onClick={() => setOpen(true)} aria-label="Find a project (Ctrl+K)">
        <Search aria-hidden="true" /><kbd>Ctrl K</kbd>
      </button>
      {open && (
        <div className="overlay" onClick={close}>
          <div className="palette" role="dialog" aria-modal="true" aria-label="Find a project" onClick={(e) => e.stopPropagation()}>
            <input autoFocus aria-label="Topic" placeholder="Try “drift” or “reinforcement learning”" value={query} onChange={(e) => setQuery(e.target.value)} />
            <ul>
              {found.map((p) => <li key={p.url}><a href={p.url} target="_blank" rel="noreferrer" onClick={close}>{p.title}</a></li>)}
              {!found.length && <li>No project matches that topic.</li>}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
