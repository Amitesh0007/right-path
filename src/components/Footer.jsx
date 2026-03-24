import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiYoutube, FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import { siteData } from '../data/siteData';
import './Footer.css';

export default function Footer() {
  const { company } = siteData;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <h3 className="footer-title brand">{company.name}</h3>
            <p className="footer-desc">
              Your Dreams, Our Guidance. We turn global dreams into reality with structured visa solutions for study, tourist, business, and PR applications.
            </p>
            <div className="social-links">
              <a href={company.social.facebook} target="_blank" rel="noopener noreferrer" className="social-icon"><FiFacebook /></a>
              <a href={company.social.instagram} target="_blank" rel="noopener noreferrer" className="social-icon"><FiInstagram /></a>
              <a href={company.social.youtube} target="_blank" rel="noopener noreferrer" className="social-icon"><FiYoutube /></a>
            </div>
          </div>

          <div className="footer-links">
            <h4 className="footer-title">Study Abroad</h4>
            <ul>
              <li><Link to="/study-in-canada">Study in Canada</Link></li>
              <li><Link to="/study-in-australia">Study in Australia</Link></li>
              <li><Link to="/study-in-uk">Study in UK</Link></li>
              <li><Link to="/study-in-germany">Study in Germany</Link></li>
              <li><Link to="/study-in-usa">Study in USA</Link></li>
              <li><Link to="/study-in-new-zealand">Study in New Zealand</Link></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4 className="footer-title">Our Services</h4>
            <ul>
              <li><Link to="/ielts-academic">IELTS Coaching</Link></li>
              <li><Link to="/pte-academic">PTE Coaching</Link></li>
              <li><Link to="/spoken-english">Spoken English</Link></li>
              <li><Link to="/french-language">French Language</Link></li>
              <li><Link to="/dmit-test">DMIT Test</Link></li>
              <li><Link to="/jobs-in-canada">Careers Abroad</Link></li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4 className="footer-title">Contact Us</h4>
            <ul>
              <li>
                <FiMapPin className="contact-icon" />
                <span>{company.address}</span>
              </li>
              <li>
                <FiPhone className="contact-icon" />
                <span>{company.phones[0]}<br/>{company.phones[1]}</span>
              </li>
              <li>
                <FiMail className="contact-icon" />
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {company.name}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
