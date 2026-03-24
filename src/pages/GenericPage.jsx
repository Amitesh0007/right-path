import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageHero from '../components/PageHero';
import './Pages.css';

export default function GenericPage({ data }) {
  if (!data) return <div className="inner-page"><div className="container"><p>Page data not found.</p></div></div>;

  return (
    <>
      <PageHero 
        title={data.title} 
        subtitle={data.subtitle}
        imageUrl={data.imageUrl}
        animationType={data.animationType || "fade-up"}
        ctaText="Get Free Consultation"
        ctaLink="tel:+919729570097"
      />
      <div className="inner-page">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="content-panel glass-panel"
          >
            <div className="prose max-w-none text-lg">
              {data.content.map((block, idx) => {
                if (block.type === 'heading') {
                  return (
                    <motion.h2 
                      key={idx} 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="content-heading"
                    >
                      {block.text}
                    </motion.h2>
                  );
                } else if (block.type === 'paragraph') {
                  return (
                    <motion.p 
                      key={idx}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.15 }}
                      className="content-paragraph"
                    >
                      {block.text}
                    </motion.p>
                  );
                } else if (block.type === 'list') {
                  return (
                    <motion.ul 
                      key={idx} 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="content-list"
                    >
                      {block.items.map((item, i) => (
                        <motion.li 
                          key={i} 
                          initial={{ opacity: 0, x: -15 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
                          className="content-list-item"
                        >
                          <span className="list-bullet">✦</span>
                          {item}
                        </motion.li>
                      ))}
                    </motion.ul>
                  );
                }
                return null;
              })}
            </div>

            {/* CTA at bottom of content */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="content-cta"
            >
              <a href="https://wa.me/919729570097" className="btn-primary" target="_blank" rel="noopener noreferrer">
                📞 Book a Free Consultation
              </a>
              <Link to="/contact-us" className="btn-secondary">
                Contact Us
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
