import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import { FaUserGraduate, FaPassport, FaFighterJet } from 'react-icons/fa';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { 
      name: 'Career Assessment', 
      dropdown: [
        { name: 'DMIT Test', path: '/dmit-test' },
        { name: 'Psychometrics Test', path: '/psychometrics-test' }
      ]
    },
    {
      name: 'Explore World',
      dropdown: [
        { name: 'Life in Canada', path: '/life-in-canada' },
        { name: 'Life in Australia', path: '/life-in-australia' },
        { name: 'Life in UK', path: '/life-in-uk' },
        { name: 'Life in USA', path: '/life-in-usa' },
        { name: 'Life in New Zealand', path: '/life-in-new-zealand' },
        { name: 'Life in Germany', path: '/life-in-germany' }
      ]
    },
    {
      name: 'Careers Abroad',
      dropdown: [
        { name: 'Jobs in Canada', path: '/jobs-in-canada' },
        { name: 'Jobs in Australia', path: '/jobs-in-australia' },
        { name: 'Jobs in UK', path: '/jobs-in-uk' },
        { name: 'Jobs in USA', path: '/jobs-in-usa' },
        { name: 'Jobs in New Zealand', path: '/jobs-in-new-zealand' },
        { name: 'Jobs in Germany', path: '/jobs-in-germany' }
      ]
    },
    {
      name: 'Learn English',
      dropdown: [
        { name: 'Spoken English', path: '/spoken-english' },
        { name: 'IELTS Academic', path: '/ielts-academic' },
        { name: 'IELTS General', path: '/ielts-general' },
        { name: 'PTE Academic', path: '/pte-academic' },
        { name: 'CELPIP', path: '/celpip' },
        { name: 'Duolingo DET', path: '/duolingo-det' }
      ]
    },
    {
      name: 'Study Abroad',
      dropdown: [
        { name: 'Study in Canada', path: '/study-in-canada' },
        { name: 'Study in Australia', path: '/study-in-australia' },
        { name: 'Study in UK', path: '/study-in-uk' },
        { name: 'Study in Germany', path: '/study-in-germany' },
        { name: 'Study in USA', path: '/study-in-usa' },
        { name: 'Study in New Zealand', path: '/study-in-new-zealand' }
      ]
    },
    { name: 'French Language', path: '/french-language' },
    { name: 'Contact Us', path: '/contact-us' }
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        
        <Link to="/" className="brand-logo-container">
          <div className="brand-icons-bundle">
            <FaUserGraduate className="logo-icon cap" />
            <FaPassport className="logo-icon visa" />
            <FaFighterJet className="logo-icon jet" />
          </div>
          <div className="brand-text-wrapper">
            <span className="brand-logo font-heading">Right Way</span>
            <span className="brand-subtext">Careers & Visas</span>
          </div>
        </Link>
        
        {/* Desktop Menu */}
        <div className="desktop-menu">
          {navLinks.map((link, idx) => (
            <div key={idx} className="nav-item">
              {link.dropdown ? (
                <>
                  <div className="nav-link dropdown-toggle">
                    {link.name} <FiChevronDown className="dropdown-icon" />
                  </div>
                  <div className="dropdown-menu">
                    {link.dropdown.map((drop, dIdx) => (
                      <Link key={dIdx} to={drop.path} className="dropdown-item">
                        {drop.name}
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <Link to={link.path} className="nav-link">
                  {link.name}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FiX /> : <FiMenu />}
        </button>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
           {navLinks.map((link, idx) => (
             <div key={idx} className="mobile-nav-item">
               {link.dropdown ? (
                 <>
                   <div className="mobile-nav-title">{link.name}</div>
                   <div className="mobile-dropdown">
                     {link.dropdown.map((drop, dIdx) => (
                       <Link key={dIdx} to={drop.path} onClick={() => setIsOpen(false)} className="mobile-dropdown-item">
                         {drop.name}
                       </Link>
                     ))}
                   </div>
                 </>
               ) : (
                 <Link to={link.path} onClick={() => setIsOpen(false)} className="mobile-nav-title link">
                   {link.name}
                 </Link>
               )}
             </div>
           ))}
        </div>
      </div>
    </nav>
  );
}
