import './Hero.css'
import logo from '../assets/logo.png'

const Hero = () => {
  return (
    <section
      className="hero-section"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70')",
      }}
    >
      <div className="hero-content">

        {/* Logo + Brand */}
        <div className="hero-logo">
          <img src={logo} alt="Falcon Logo" />
        </div>

        {/* Headline */}
        <h2 className="hero-title">
          Precision in Every Coat
        </h2>

        {/* Subtitle */}
        <p className="hero-subtitle">
          Premium Automotive Paint Distribution
        </p>

        {/* Button */}
        <button className="hero-button">
          Explore Products
        </button>

      </div>
    </section>
  );
};

export default Hero;
