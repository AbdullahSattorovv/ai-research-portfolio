import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Playground from './Playground';
import Evidence from './Evidence';

export default function Home() {
  return (
    <>
    <div className="hero">
      <div>
        <h1>Machine learning you can measure and trust</h1>
        <p className="lead">I’m Abdullah Sattorov, an ML engineer and AI researcher working on model evaluation, uncertainty and dependable inference.</p>
        <div className="actions">
          <Link to="/portfolio" className="button">View selected work<ArrowRight className="icon" aria-hidden="true" /></Link>
          <Link to="/contact" className="button ghost">Contact</Link>
        </div>
      </div>
      <Playground />
    </div>
    <Evidence />
    </>
  );
}
