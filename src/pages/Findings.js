import data from '../data/portfolio.json';

export default function Findings() {
  return (
    <div className="findings">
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
