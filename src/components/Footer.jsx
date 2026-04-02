import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-wave"></div>
      <div className="footer-content">
        <div className="footer-logo">
          <h2>Coffee Waves</h2>
          <p>Cairo's premium coffee & matcha destination.</p>
        </div>
        <div className="footer-links">
          <div className="link-group">
            <h3>Follow Us</h3>
            <a href="https://www.instagram.com/_coffeewaves/" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
          <div className="link-group">
            <h3>Locations</h3>
            <p>📍 Patio Oro, New Cairo</p>
            <p>📍 La Vista Bay, North Coast</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
