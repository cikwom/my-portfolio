
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="site-header">
      <nav className="navbar">
        <Link to="/" className="logo">
        INDIGO<span>_21</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/journey">Journey</Link>
        </div>

        <Link to="/contact" className="nav-contact">
          Let's connect <span>↗</span>
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
