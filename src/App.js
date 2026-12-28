import { useEffect } from 'react';
import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import { BrainCircuit, UserRound, FolderGit2, FlaskConical, Send, Github, Linkedin, Youtube, MessageCircle } from 'lucide-react';
import Home from './pages/Home';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Lab from './pages/Lab';
import Contact from './pages/Contact';
import './App.css';

const pages = [['/about', 'About', UserRound], ['/portfolio', 'Projects', FolderGit2], ['/lab', 'AI lab', FlaskConical], ['/contact', 'Contact', Send]];
const social = [
  ['GitHub', 'https://github.com/AbdullahSattorovv', Github],
  ['LinkedIn', 'https://www.linkedin.com/in/abdullah-s-97ba17285', Linkedin],
  ['YouTube', 'https://youtube.com/@ProAIdeveloper', Youtube],
  ['Telegram', 'https://t.me/profprogrammers', MessageCircle],
];

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => { document.documentElement.scrollTop = 0; }, [pathname]);
  return (
    <>
      <header>
        <Link to="/" className="brand"><BrainCircuit className="icon" />Abdullah Sattorov</Link>
        <nav>
          {pages.map(([to, label, Icon]) => (
            <NavLink key={to} to={to}><Icon className={`icon i-${to.slice(1)}`} aria-hidden="true" /><span>{label}</span></NavLink>
          ))}
        </nav>
      </header>
      <main key={pathname}>
        <Routes>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="lab" element={<Lab />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <footer>
        {social.map(([label, href, Icon]) => (
          <a key={label} href={href} target="_blank" rel="noreferrer"><Icon className="icon" aria-hidden="true" />{label}</a>
        ))}
      </footer>
    </>
  );
}
