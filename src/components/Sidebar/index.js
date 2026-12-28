import './index.scss'
import { useState } from 'react'
import LogoS from '../../assets/images/logo-a.png' 
import LogoSubtitle from '../../assets/images/logo-y-abdullah.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faLinkedin,
  faGithub,
  faYoutube, 
  faTelegram, 
} from '@fortawesome/free-brands-svg-icons'
import {
  faHome,
  faUser,
  faEnvelope,
  faSuitcase,
  faBars,
  faClose,
  faFlask,
} from '@fortawesome/free-solid-svg-icons'
import { Link, NavLink } from 'react-router-dom'

const Sidebar = () => {
  const [showNav, setShowNav] = useState(false);

  return (
    <div className="nav-bar">
      <Link 
        className="logo"
        to="/"
        onClick={() => setShowNav(false)}>
        <img src={LogoS} alt="Logo" />
        <img className="sub-logo" src={LogoSubtitle} alt="" />
      </Link>
      <nav className={showNav ? 'mobile-show' : ''}>
        <NavLink 
          exact="true"
          activeclassname="active"
          to="/"
          aria-label="Home page"
          onClick={() => setShowNav(false)}>
          <FontAwesomeIcon icon={faHome} color="#8b9bb8" />
        </NavLink>
        <NavLink 
          activeclassname="active"
          className="about-link"
          to="/about"
          aria-label="About page"
          onClick={() => setShowNav(false)}>
          <FontAwesomeIcon icon={faUser} color="#8b9bb8" />
        </NavLink>
        <NavLink
          activeclassname="active"
          className="portfolio-link"
          to="/portfolio"
          aria-label="Portfolio page"
          onClick={() => setShowNav(false)}
        >
          <FontAwesomeIcon icon={faSuitcase} color="#8b9bb8" />
        </NavLink>
        <NavLink className="lab-link" to="/lab" aria-label="AI Lab" onClick={() => setShowNav(false)}>
          <FontAwesomeIcon icon={faFlask} color="#8b9bb8" />
        </NavLink>
        <NavLink
          activeclassname="active"
          className="contact-link"
          to="/contact"
          aria-label="Contact page"
          onClick={() => setShowNav(false)}
        >
          <FontAwesomeIcon icon={faEnvelope} color="#8b9bb8" />
        </NavLink>
        <FontAwesomeIcon 
          onClick={() => setShowNav(false)}
          icon={faClose}
          color="#4fd1c5"
          size="3x"
          className='close-icon' />
      </nav>
      <ul>
        <li>
          <a
            aria-label="LinkedIn"
            href="https://www.linkedin.com/in/abdullah-s-97ba17285"
            target="_blank"
            rel="noreferrer"
          >
            <FontAwesomeIcon
              icon={faLinkedin}
              color="#8b9bb8"
              className="anchor-icon"
            />
          </a>
        </li>
        <li>
          <a
            aria-label="GitHub"
            href="https://github.com/AbdullahSattorovv"
            target="_blank"
            rel="noreferrer"
          >
            <FontAwesomeIcon
              icon={faGithub}
              color="#8b9bb8"
              className="anchor-icon"
            />
          </a>
        </li>
        <li>
          <a
            aria-label="YouTube"
            href="https://youtube.com/@ProAIdeveloper?si=7HoP7h_b6vJAnAO1"
            rel="noreferrer"
            target="_blank"
          >
            <FontAwesomeIcon
              icon={faYoutube}
              color="#8b9bb8"
              className="anchor-icon"
            />
          </a>
        </li> 
        <li>
          <a
            aria-label="Telegram"
            href="https://t.me/profprogrammers"
            target="_blank"
            rel="noreferrer"
          >
            <FontAwesomeIcon
              icon={faTelegram}
              color="#8b9bb8"
              className="anchor-icon"
            />
          </a>
        </li>
      </ul>
      <FontAwesomeIcon 
          onClick={() => setShowNav(true)}
          icon={faBars}
          color="#4fd1c5"
          size="3x"
          className='hamburger-icon' />
    </div>
  )
}

export default Sidebar
