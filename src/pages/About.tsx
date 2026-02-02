// src/pages/About.tsx

/*
  About Page
  ----------
  Requirements:
  - Show project description
  - Show developer details
  - Display image centered (small, high quality)
  - Footer with © GP All rights reserved
*/

import "./About.css";
import seaImage from "../assets/sea1.jpg";

const About = () => {
  return (
    <div className="about-page">
      <div className="about-card">
        <h1>About This Project</h1>

        <p>
          Cryptonite is a cryptocurrency dashboard built with React and
          TypeScript.  
          It demonstrates real-time data fetching, Redux state management,
          and API integrations.
        </p>

        <p>
          Users can explore cryptocurrencies, manage favorites, track live
          reports, and receive AI-based recommendations.
        </p>

        <h2>Developer</h2>
        <p className="developer-text">
          Full Stack Web Developer <br />
          Second Project – React | TypeScript | APIs | AI
        </p>

        {/* Centered Image */}
        <div className="about-image-wrapper">
          <img src={seaImage} alt="Sea View" />
        </div>

        {/* Footer */}
        <footer className="about-footer">
          © GP All rights reserved
        </footer>
      </div>
    </div>
  );
};

export default About;
