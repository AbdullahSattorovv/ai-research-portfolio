import { Link } from 'react-router-dom';
import data from '../data/portfolio.json';
import Playground from './Playground';
import ProjectCard from './ProjectCard';

export default function Home() {
  return (
    <>
      <div className="hero">
        <div>
          <h1>Machine learning you can measure and trust</h1>
          <p className="lead">I’m Abdullah Sattorov, an ML engineer and AI researcher. I build models, test how reliable they are, and show where they fail.</p>
          <div className="actions">
            <Link to="/portfolio" className="button">View selected work</Link>
            <Link to="/match" className="button ghost">Match a job description</Link>
            <Link to="/contact" className="button ghost">Contact</Link>
          </div>
        </div>
        <Playground />
      </div>
      <section>
        <h2>What I work on</h2>
        <div className="areas">
          <div><h3>Reliable predictions</h3><p>Probability calibration, conformal prediction and leakage-aware evaluation.</p></div>
          <div><h3>Learning systems</h3><p>Reinforcement learning, neuroevolution and neural networks written from scratch.</p></div>
          <div><h3>Models in production</h3><p>Dataset-shift detection, inference APIs and reproducible benchmarks.</p></div>
        </div>
      </section>
      <section>
        <h2>Key findings from my experiments</h2>
        {data.portfolio.slice(0, 3).map((p) => <ProjectCard key={p.url} p={p} />)}
        <p><Link to="/portfolio">See all {data.portfolio.length} projects</Link></p>
      </section>
    </>
  );
}
