import { NavLink } from 'react-router-dom';

// Navbar appears on every page and lets you navigate between pages
export default function Navbar() {
  return (
    <nav className="navbar">
      {/* Logo / Site name */}
      <NavLink to="/" className="navbar-logo">
        Gals<span>Dictionary</span>
      </NavLink>

      {/* Navigation links */}
      <ul className="navbar-links">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => isActive ? 'active' : ''}
            end
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/history"
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            History
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/about"
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            About
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
