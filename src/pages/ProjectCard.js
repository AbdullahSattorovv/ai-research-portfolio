export default function ProjectCard({ p }) {
  return (
    <article className="project">
      <div>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
        <div className="links">
          <a href={p.url} target="_blank" rel="noreferrer">Code</a>
          {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Live demo</a>}
        </div>
      </div>
      <p className="result">{p.result}</p>
    </article>
  );
}
