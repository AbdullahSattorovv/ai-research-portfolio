import { useEffect } from 'react';
import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import { Github, Linkedin, Youtube, MessageCircle } from 'lucide-react';
import Home from './pages/Home';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Match from './pages/Match';
import Lab from './pages/Lab';
import Contact from './pages/Contact';
import Ask from './pages/Ask';
import Palette from './pages/Palette';
import './App.css';

const pages = [['/portfolio', 'Projects'], ['/ask', 'Ask AI'], ['/match', 'Job match'], ['/lab', 'AI lab'], ['/about', 'About'], ['/contact', 'Contact']];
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
      <div className="progress" aria-hidden="true" />
      <header>
        <Link to="/" className="brand">Abdullah Sattorov</Link>
        <nav>
          {pages.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
        </nav>
        <Palette />
      </header>
      <main key={pathname}>
        <Routes>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="ask" element={<Ask />} />
          <Route path="match" element={<Match />} />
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
