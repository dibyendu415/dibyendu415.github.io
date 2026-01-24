import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { FaBars, FaTimes, FaInfo, FaLaptop, FaCogs, FaGlobe, FaTasks } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const [click, setClick] = useState(false);
  const [scroll, setScroll] = useState(false);

  const handleClick = () => setClick(!click);
  const closeMobileMenu = () => setClick(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScroll(true);
      } else {
        setScroll(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={scroll ? 'navbar scrolled' : 'navbar'}>
      <Link to="hero" spy={true} smooth={true} offset={-80} duration={500} className="nav-logo" onClick={closeMobileMenu}>
        <img src="/assets/img/logo2.png" alt="Logo" />
        Dibyendu Maji
      </Link>

      <div className="hamburger" onClick={handleClick}>
        {click ? <FaTimes size={24} /> : <FaBars size={24} />}
      </div>

      <ul className={click ? 'nav-menu active' : 'nav-menu'}>
        <li className="nav-item">
          <Link to="about" spy={true} smooth={true} offset={-80} duration={500} className="nav-link" onClick={closeMobileMenu}>
            <FaInfo className="nav-icon" /> About
          </Link>
        </li>
        <li className="nav-item">
          <Link to="services" spy={true} smooth={true} offset={-80} duration={500} className="nav-link" onClick={closeMobileMenu}>
            <FaLaptop className="nav-icon" /> Passion
          </Link>
        </li>
        <li className="nav-item">
          <Link to="skills" spy={true} smooth={true} offset={-80} duration={500} className="nav-link" onClick={closeMobileMenu}>
            <FaCogs className="nav-icon" /> Skills
          </Link>
        </li>
        <li className="nav-item">
          <Link to="experience" spy={true} smooth={true} offset={-80} duration={500} className="nav-link" onClick={closeMobileMenu}>
            <FaGlobe className="nav-icon" /> Experience
          </Link>
        </li>
        <li className="nav-item">
          <Link to="portfolio" spy={true} smooth={true} offset={-80} duration={500} className="nav-link" onClick={closeMobileMenu}>
            <FaTasks className="nav-icon" /> Projects
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
