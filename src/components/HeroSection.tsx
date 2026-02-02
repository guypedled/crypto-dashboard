import "./HeroSection.css";

/*
  HeroSection Component
  --------------------
  This section is the main banner of the Home page.

  Requirements covered:
  - Large hero image
  - Parallax scrolling effect
  - Centered title + subtitle
  - Professional UI like the project design screenshots
*/

const HeroSection = () => {
  return (
    <section className="hero-section">
      {/* Dark overlay above the image for better readability */}
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>Cryptonite</h1>

          <p>
            Track top cryptocurrencies in real time, manage favorites,
            and receive AI recommendations.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
