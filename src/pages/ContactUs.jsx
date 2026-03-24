import { siteData } from '../data/siteData';
import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import { motion } from 'framer-motion';
import PageHero from '../components/PageHero';
import './Pages.css';

export default function ContactUs() {
  const { company } = siteData;

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent! We will contact you shortly.");
  };

  return (
    <>
      <PageHero 
        title="Contact Us" 
        subtitle="Get in touch with our expert consultants today and start your journey abroad."
        imageUrl="https://images.unsplash.com/photo-1516387938699-a93567ec168e?auto=format&fit=crop&q=80&w=2000"
        animationType="zoom-in"
      />
      <div className="inner-page">
        <div className="container overflow-wrapper">
          <div className="contact-grid-modern glass-panel">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="contact-info"
          >
            <h2 className="contact-title">Get in Touch</h2>
            <p className="contact-subtitle">
              We are here to help you turn your global dreams into reality. Contact us today for a free consultation.
            </p>
            
            <div className="info-items">
              <div className="info-item">
                <FiMapPin className="info-icon" />
                <div>
                  <h3 className="info-title">Address</h3>
                  <p className="info-text">{company.address}</p>
                </div>
              </div>
              <div className="info-item">
                <FiPhone className="info-icon" />
                <div>
                  <h3 className="info-title">Phone</h3>
                  {company.phones.map((phone, i) => (
                    <p key={i} className="info-text">{phone}</p>
                  ))}
                </div>
              </div>
              <div className="info-item">
                <FiMail className="info-icon" />
                <div>
                  <h3 className="info-title">Email</h3>
                  <a href={`mailto:${company.email}`} className="info-link">{company.email}</a>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="contact-form-wrapper glass-panel"
          >
            <h3 className="form-title">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group-split">
                <input type="text" placeholder="First Name" required className="form-input" />
                <input type="text" placeholder="Last Name" className="form-input" />
              </div>
              <input type="email" placeholder="Email Address" required className="form-input" />
              <input type="tel" placeholder="Phone Number" className="form-input" />
              <textarea placeholder="Your Message (Max 180 chars)" maxLength="180" rows="5" className="form-input resize-none"></textarea>
              <button type="submit" className="btn-primary form-submit">Submit Request</button>
            </form>
          </motion.div>
        </div>

        {/* Map */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="map-container"
        >
            <iframe 
              src="https://maps.google.com/maps?q=Right%20Way%20Career%20Consultants%20Yamunanagar&t=&z=13&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{border:0}} 
              allowFullScreen="" 
              loading="lazy">
            </iframe>
        </motion.div>
        </div>
      </div>
    </>
  );
}
