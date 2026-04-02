import logo from '../assets/logo.jpg';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <a href="/" className="logo">
          <img src={logo} alt="Coffee Waves" className="logo-img" />
        </a>
        <nav className="nav-links">
          <a href="#menu">Menu</a>
          <a href="#about">About</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
