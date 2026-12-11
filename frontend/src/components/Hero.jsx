

import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <p className="hero-tagline">
          YOUR DIGITAL GATEWAY TO TAMBARAM
        </p>

        <h1>
          Everything About Tambaram.
          <span> One Station.</span>
        </h1>

        <p className="hero-description">
          Explore train information, station facilities,
          platforms, routes and passenger services-
          all in one place.
        </p>

        <div className="hero-highlights">

          <div className="hero-highlights-heading">
            <span className="hero-highlights-line"></span>
            <span>TAMBARAM RAILWAYS</span>
          </div>

          <h2>
            One Station. <span>Every Connection.</span>
          </h2>

          <div className="hero-highlight-grid">

            <div className="hero-highlight-item">
              <span className="hero-highlight-icon">🚆</span>
              <span>Train Information</span>
            </div>

            <div className="hero-highlight-item">
              <span className="hero-highlight-icon">📍</span>
              <span>Platform Guide</span>
            </div>

            <div className="hero-highlight-item">
              <span className="hero-highlight-icon">🏢</span>
              <span>Station Facilities</span>
            </div>

            <div className="hero-highlight-item">
              <span className="hero-highlight-icon">🛤️</span>
              <span>Routes & Connectivity</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
