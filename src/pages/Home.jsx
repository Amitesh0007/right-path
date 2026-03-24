import AirplaneAnimation from '../components/AirplaneAnimation';
import GlobalReach from '../components/GlobalReach';
import './Home.css';
import { siteData } from '../data/siteData';
import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiStar, FiArrowRight } from 'react-icons/fi';
import { FaWhatsapp, FaGraduationCap, FaPassport, FaGlobeAmericas, FaPlaneDeparture } from 'react-icons/fa';
import { HiOutlineAcademicCap } from 'react-icons/hi2';
import { IoDocumentTextOutline } from 'react-icons/io5';

function CountUp({ target, suffix = "", duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const increment = target / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Home() {
  const countryLinks = {
    canada: '/study-in-canada',
    australia: '/study-in-australia',
    uk: '/study-in-uk',
    germany: '/study-in-germany',
    usa: '/study-in-usa',
    newZealand: '/study-in-new-zealand'
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        {/* Full Background Image */}
        <div className="hero-bg"></div>
        {/* Dark Overlay */}
        <div className="hero-overlay"></div>

        <AirplaneAnimation />
        <div className="hero-floating-icons">
          <div className="floating-icon icon-1"><FaGraduationCap /></div>
          <div className="floating-icon icon-2"><FaPassport /></div>
          <div className="floating-icon icon-3"><FaGlobeAmericas /></div>
          <div className="floating-icon icon-4"><FaPlaneDeparture /></div>
          <div className="floating-icon icon-5"><HiOutlineAcademicCap /></div>
          <div className="floating-icon icon-6"><IoDocumentTextOutline /></div>
        </div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container hero-content text-center"
        >
          <motion.span
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="hero-badge"
          >
            ✈️ Yamunanagar's Trusted Visa Consultants
          </motion.span>
          <h1 className="hero-title">
            Your Dreams, <span className="hero-title-accent">Our Guidance</span>
          </h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="hero-subtitle"
          >
            Right Way Career Consultants provides professional visa services in Yamunanagar with complete guidance for study, tourist, business, and PR visa applications.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="hero-actions"
          >
            <a href="tel:+919729570097" className="btn-primary">Get Free Consultation</a>
            <a href="#services" className="btn-secondary-light">Explore Services</a>
          </motion.div>
        </motion.div>

        {/* Bottom Curve */}
        <div className="hero-bottom-shape">
          <svg viewBox="0 0 1440 120" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,42.7C1120,32,1280,32,1360,32L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" fill="var(--white)" />
          </svg>
        </div>
      </section>

      {/* Statistics Counter Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {siteData.stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="stat-card glass-panel"
              >
                <div className="stat-value text-gradient">
                  <CountUp target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section section-padding">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Our Visa Services</h2>
            <p className="section-subtitle">Comprehensive solutions for all your travel and migration needs</p>
          </div>
          
          <div className="services-grid">
            {siteData.services.map((service, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="service-card glass-panel"
              >
                <div className="service-icon-wrapper">
                  <div className="service-icon text-gradient">✥</div>
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.desc}</p>
                <button className="service-btn">Learn More →</button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultancy Services Section */}
      <section className="consultancy-section section-padding">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">How We Help You</h2>
            <p className="section-subtitle">End-to-end support from profile assessment to visa approval</p>
          </div>
          <div className="consultancy-grid">
            {siteData.consultancyServices.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="consultancy-card glass-panel"
              >
                <div className="consultancy-icon">{service.icon}</div>
                <div className="consultancy-content">
                  <h3 className="consultancy-title">{service.title}</h3>
                  <p className="consultancy-desc">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="about-section section-padding">
        <div className="container">
          <div className="about-grid">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="about-content"
            >
              <h2 className="section-title">{siteData.about.title}</h2>
              <p className="about-description">{siteData.about.description}</p>
              <div className="about-highlights">
                {siteData.about.highlights.map((highlight, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + idx * 0.1, duration: 0.5 }}
                    className="about-highlight-item"
                  >
                    <span className="highlight-check">✓</span>
                    <span>{highlight}</span>
                  </motion.div>
                ))}
              </div>
              <Link to="/contact-us" className="btn-primary" style={{ marginTop: '2rem' }}>
                Get Started Today <FiArrowRight />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="about-image-wrapper"
            >
              <div className="about-image" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800)` }}></div>
              <div className="about-image-accent"></div>
            </motion.div>
          </div>
        </div>
      </section>

      <GlobalReach />
      {/* Preferred Nations */}
      <section className="nations-section section-padding">
         <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Preferred Nations</h2>
            <p className="section-subtitle">Explore opportunities in top destinations around the world</p>
          </div>

          <div className="nations-grid">
            {Object.entries(siteData.countries).map(([key, country], idx) => (
              <motion.div 
                key={key} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="nation-card-image glass-panel"
              >
                <Link to={countryLinks[key]} style={{ display: 'contents' }}>
                  <div 
                    className="nation-card-bg" 
                    style={{backgroundImage: `url(${country.image})`}}
                  ></div>
                  <div className="nation-card-overlay"></div>
                  
                  <div className="nation-card-content">
                    <div className="nation-header">
                      <span className="nation-flag-icon">{country.flag}</span>
                      <h3 className="nation-name-styled font-heading">{country.name}</h3>
                    </div>
                    <ul className="nation-facts-styled">
                      {country.facts.slice(0, 2).map((fact, i) => (
                        <li key={i}>{fact}</li>
                      ))}
                    </ul>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
         </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section section-padding">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">What Our Students Say</h2>
            <p className="section-subtitle">Real stories from real students who achieved their dreams with us</p>
          </div>
          <div className="testimonials-grid">
            {siteData.testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="testimonial-card glass-panel"
              >
                <div className="testimonial-stars">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FiStar key={i} className="star-icon" />
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.review}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{testimonial.name.charAt(0)}</div>
                  <span className="testimonial-name">{testimonial.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919729570097"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}
