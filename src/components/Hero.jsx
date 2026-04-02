import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="wave-text">Welcome to</span>
          <br/>Coffee Waves !
        </h1>
        <p className="hero-subtitle">Together again, we sip.</p>
        <a href="#menu" className="primary-btn">Explore Menu</a>
      </div>
      <div className="hero-decor">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>
    </section>
  );
};

export default Hero;
