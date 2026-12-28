import data from '../data/portfolio.json';

export default function Evidence() {
  return (
    <section className="evidence">
      <h2>Measured results</h2>
      <p>Each figure comes from the project’s README, shown with what limits it.</p>
      <dl>
        {data.portfolio.filter((p) => p.result).map((p) => (
          <div key={p.url}>
            <dt><a href={p.url} target="_blank" rel="noreferrer">{p.title}</a></dt>
            <dd>{p.result}<small>{p.note}</small></dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
