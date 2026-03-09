import "./NavBar.css";
import React from 'react';
import { Link } from 'react-router-dom';

function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <a href="/">MyApp</a>
        </div>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-link">About</Link>
          </li>
          <li className="nav-item">
            <Link to="/services" className="nav-link">Services</Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className="nav-link">Contact</Link>
          </li>
        </ul>
        <div id="navauth" className="nav-auth">
<button className="auth-btn login">
            <Link to="/login">Log in</Link>
          </button>
          <button className="auth-btn signup"><Link to="/signin">Sign1 Up</Link></button>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
