import { useState } from 'react';
import data from '../data/portfolio.json';
import { search, tokenize } from '../lib/search';
import ProjectCard from './ProjectCard';

const generic = new Set('we our will be as at from that this experience experienced strong team skills role engineer senior years ability knowledge looking using build building work working'.split(' '));
const sample = 'We are hiring an ML engineer to deploy models to production, monitor data drift, and quantify uncertainty. Experience with calibration, PyTorch and FastAPI is a plus.';

export default function Match() {
  const [text, setText] = useState('');
  const words = [...new Set(tokenize(text))].filter((w) => !generic.has(w));
  const top = search(data.portfolio, words.join(' ')).slice(0, 3);
  return (
    <>
      <h1>Match a job description</h1>
      <p className="lead">Paste a role to see the most relevant projects and the words that matched. This is keyword retrieval (BM25) that runs in your browser, so your text is never uploaded.</p>
      <textarea aria-label="Job description" placeholder="Paste the job description here" value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={() => setText(sample)}>Try an example</button>
      <section aria-live="polite">
        {words.length > 0 && <h2>{top.length ? 'Most relevant projects' : 'No matching words yet. Add the skills the role asks for.'}</h2>}
        {top.map(({ doc }) => {
          const own = new Set(tokenize([doc.title, doc.description, doc.result, doc.tags].join(' ')));
          return <ProjectCard key={doc.url} p={doc} matched={words.filter((w) => own.has(w))} />;
        })}
      </section>
    </>
  );
}
