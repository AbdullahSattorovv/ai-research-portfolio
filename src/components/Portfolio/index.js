import { useEffect, useState } from 'react';
import Loader from 'react-loaders';
import AnimatedLetters from '../AnimatedLetters';
import portfolioData from '../../data/portfolio.json';
import './index.scss';
import { search } from '../../lib/search';

const Portfolio = () => {
  const [letterClass, setLetterClass] = useState('text-animate');

  const [query, setQuery] = useState('');
  const projects = query.trim()
    ? search(portfolioData.portfolio, query).map((r) => r.doc)
    : portfolioData.portfolio;

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass('text-animate-hover');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="container portfolio-page">
        <h1 className="page-title">
          <AnimatedLetters
            letterClass={letterClass}
            strArray={['P', 'o', 'r', 't', 'f', 'o', 'l', 'i', 'o']}
            idx={15}
          />
        </h1>
        <input
          className="project-search"
          type="search"
          aria-label="Search projects"
          placeholder="Search projects: try calibration or CNN"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="images-container">
          {projects.length === 0 && <p>No project matches that search.</p>}
          {projects.map((project) => (
            <div className="image-box" key={project.url}>
              <img
                src={process.env.PUBLIC_URL + project.cover}
                className="portfolio-image"
                alt={project.title}
              />
              <div className="content">
                <p className="title">{project.title}</p>
                <h4 className="description">{project.description}</h4>
                <a
                  className="btn"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Repository
                </a>
                {project.demo && (
                  <a className="btn" href={project.demo} target="_blank" rel="noopener noreferrer">
                    Live demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Loader type="pacman" />
    </>
  );
};

export default Portfolio;
