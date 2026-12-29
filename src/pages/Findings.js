import { useEffect, useRef } from 'react';
import data from '../data/portfolio.json';

export default function Findings() {
  const root = useRef(null);
  // Bars grow once, when each chart first scrolls into view. Without the observer they are simply full.
  useEffect(() => {
    if (!window.IntersectionObserver) return undefined;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.remove('waiting'); io.unobserve(e.target); }
    }), { threshold: 0.4 });
    root.current.querySelectorAll('figure').forEach((f) => { f.classList.add('waiting'); io.observe(f); });
    return () => io.disconnect();
  }, []);

  return (
    <div className="findings" ref={root}>
      {data.portfolio.filter((p) => p.chart).map((p) => (
        <figure key={p.url}>
          <h3>{p.chart.question}</h3>
          {p.chart.bars.map((b, i) => (
            <div className="bar" key={b.label}>
              <span>{b.label}</span><strong>{b.text}</strong>
              <i className={i ? 'alt' : ''} style={{ width: `${(b.value / p.chart.max) * 100}%` }} />
            </div>
          ))}
          <figcaption><a href={p.url} target="_blank" rel="noreferrer">Method and code: {p.title}</a></figcaption>
        </figure>
      ))}
    </div>
  );
}
