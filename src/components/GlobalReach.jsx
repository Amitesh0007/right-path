import React from 'react';
import './GlobalReach.css';

const mapBgUrl = 'https://rightwaysindia.com/wp-content/uploads/2025/11/4c5a9022-a409-43a3-87b5-c9d7530921b0.svg';

const destinations = [
  // Coordinates tuned for the new specific rightwaysindia.com SVG background
  { id: 'canada', name: 'CANADA', top: '34.6%', left: '17.5%' }, // Exact NA coord
  { id: 'uk', name: 'UK', top: '32%', left: '48%' },       
  { id: 'europe', name: 'EUROPE', top: '36%', left: '52%' },
  { id: 'australia', name: 'AUSTRALIA', top: '75%', left: '85%' },
  { id: 'nz', name: 'NEW ZEALAND', top: '82%', left: '92%' }
];

const origin = { top: '47%', left: '73.7%' }; // Exact extracted INDIA coordinate

const GlobalReach = () => {
  return (
    <section className="global-reach-section section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">Our Global Reach</h2>
          <p className="section-subtitle" style={{ maxWidth: '900px', margin: '0 auto' }}>
            Right Way Career Consultants has built strong pathways across key international nodes, enabling seamless reach into major educational and professional hubs globally. Our growing network supports time-definite domestic corridors and global transitions, ensuring smooth connections from India to your dream international destinations.
          </p>
        </div>

        <div className="rw-map-wrap">
          <img 
            src={mapBgUrl}
            alt="Global Map" 
            className="rw-map-img" 
          />

          <svg className="rw-routes" viewBox="0 0 1000 500" preserveAspectRatio="none">
            {/* India to Canada (North America coord) */}
            <path id="route-canada" className="rw-route" d="M737 235 Q 450 100 175 173" />
            
            {/* India to UK */}
            <path id="route-uk" className="rw-route" d="M737 235 Q 600 120 480 160" />
            
            {/* India to Europe */}
            <path id="route-europe" className="rw-route" d="M737 235 Q 620 150 520 180" />
            
            {/* India to Australia */}
            <path id="route-australia" className="rw-route" d="M737 235 Q 780 300 850 375" />
            
            {/* India to New Zealand */}
            <path id="route-nz" className="rw-route" d="M737 235 Q 820 320 920 410" />
          </svg>

          <div className="rw-marker rw-india" style={{ top: origin.top, left: origin.left }}></div>
          <div className="rw-label rw-label-india" style={{ top: `calc(${origin.top} - 30px)`, left: origin.left }}>INDIA</div>

          {destinations.map(dest => (
            <React.Fragment key={dest.id}>
              <div className="rw-marker" style={{ top: dest.top, left: dest.left }}></div>
              <div className="rw-label" style={{ top: `calc(${dest.top} - 30px)`, left: dest.left }}>{dest.name}</div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GlobalReach;
