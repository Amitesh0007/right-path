import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './PageHero.css';

export default function PageHero({ title, subtitle, imageUrl, animationType = "fade-up", ctaText, ctaLink }) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="page-hero">
      {/* Background Image with Parallax */}
      <div 
        className="page-hero-bg" 
        style={{ 
          backgroundImage: `url(${imageUrl})`,
          transform: `translateY(${scrollY * 0.4}px)`
        }}
      ></div>
      
      {/* Dark Overlay for Readability */}
      <div className="page-hero-overlay"></div>

      {/* Floating Particles */}
      <div className="hero-floating-shapes">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </div>

      {/* Hero Content */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
        className="container page-hero-content"
      >
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="page-hero-title"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="page-hero-subtitle"
          >
            {subtitle}
          </motion.p>
        )}
        {ctaText && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="page-hero-cta"
          >
            <a href={ctaLink || "tel:+919729570097"} className="btn-primary">{ctaText}</a>
          </motion.div>
        )}
      </motion.div>
      
      {/* Decorative Bottom Curve */}
      <div className="page-hero-shape">
        <svg viewBox="0 0 1440 120" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,42.7C1120,32,1280,32,1360,32L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" fill="var(--bg-color)" />
        </svg>
      </div>
    </div>
  );
}
