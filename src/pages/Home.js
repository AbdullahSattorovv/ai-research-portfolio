import { Link } from 'react-router-dom';
import data from '../data/portfolio.json';
import Playground from './Playground';
import ProjectCard from './ProjectCard';
import Findings from './Findings';

export default function Home() {
  return (
    <>
      <div className="stage">
        <div className="intro">
          <h1>Machine learning you can measure and trust</h1>
          <p>I’m Abdullah Sattorov, an ML engineer and AI researcher. I build models, test how reliable they are, and show where they fail.</p>
          <div className="actions">
            <Link to="/portfolio" className="button">View selected work</Link>
            <Link to="/ask" className="button ghost">Ask about my research</Link>
            <Link to="/match" className="button ghost">Match a job description</Link>
            <Link to="/contact" className="button ghost">Contact</Link>
          </div>
        </div>
        <Playground />
      </div>
      <section>
        <h2>What my experiments found</h2>
        <p className="lead">Each result is compared against something, so you can judge whether it matters.</p>
        <Findings />
      </section>
      <section>
        <h2>Reliability work</h2>
        {data.portfolio.filter((p) => p.area === 'Reliability').map((p) => <ProjectCard key={p.url} p={p} />)}
        <p><Link to="/portfolio">See all {data.portfolio.length} projects</Link></p>
      </section>
    </>
  );
}
