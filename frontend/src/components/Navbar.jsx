import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

// Below this scroll offset the navbar stays transparent, absolutely
// positioned over the hero image. Past it, it pins to the top of the
// viewport with a solid background so it never blends into page text.
const SOLID_SCROLL_THRESHOLD = 0;

export default function Navbar() {
  const [solid, setSolid] = useState(window.scrollY > SOLID_SCROLL_THRESHOLD);

  useEffect(() => {
    function handleScroll() {
      setSolid(window.scrollY > SOLID_SCROLL_THRESHOLD);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar${solid ? ' navbar--solid' : ''}`}>
      <div className="navbar__brand">
        <img
          src="/images/logo.png"
          alt=""
          className="navbar__logo"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <span>BAANRAI PACHONG</span>
      </div>

      <nav className="navbar__links">
        <NavLink to="/home" end>
          Home
        </NavLink>
        <a href="/home#rooms">Rooms</a>
        <NavLink to="/activities">Activities</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/booking">My Bookings</NavLink>
        <NavLink to="/login" className="navbar__cta">
          Login
        </NavLink>
      </nav>
    </header>
  );
}
