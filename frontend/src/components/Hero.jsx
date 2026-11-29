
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
          platforms, routes and passenger services —
          all in one place.
        </p>

        <div className="hero-search">
          <input
            type="text"
            placeholder="Search trains or destinations..."
          />

          <button type="button">
            Search
          </button>
        </div>

      </div>

    </section>
  );
}

export default Hero;
