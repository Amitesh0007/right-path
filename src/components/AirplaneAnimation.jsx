import './AirplaneAnimation.css';

export default function AirplaneAnimation() {
  return (
    <div className="airplane-container">
      {/* Cloud particles */}
      <div className="cloud cloud-1"></div>
      <div className="cloud cloud-2"></div>
      <div className="cloud cloud-3"></div>
      <div className="cloud cloud-4"></div>
      
      {/* The airplane SVG */}
      <div className="airplane">
        <svg viewBox="0 0 512 512" width="120" height="120" xmlns="http://www.w3.org/2000/svg">
          <path fill="var(--primary)" d="M503.4 207.1l-145-21-125-156c-6.8-8.5-17.7-12.8-28.7-11.2l-47.5 6.9c-8.9 1.3-15.3 9.7-13.8 18.7l30.3 189.5-103 15-46-51.5c-6.2-6.9-15.6-10-24.8-8l-26.6 5.6c-7.9 1.6-11.7 11-7 18.1l49.2 73.6c4.6 6.9 12.3 11 20.6 11l81.6 0 112 166.5c6.8 10 18.2 16 30.4 16h49.2c10.4 0 17.6-10 15.1-20.1L279.4 250.6h176c11.9 0 22.8-6.1 29.1-16L511 199.3c5-8 0.1-18.7-9.3-18.2z"/>
        </svg>
        <div className="trail"></div>
      </div>
    </div>
  );
}
