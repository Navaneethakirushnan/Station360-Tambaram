import { useState } from 'react';
import './Navbar.css';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = () => {
    closeMenu();
    logout();
    navigate('/login');
  };

  return (
    <nav className="site-navbar">
      <div className="navbar-header">
        <div className="logo">
          <Link to="/" onClick={closeMenu}>
            Station360
          </Link>
        </div>

        <div className="navbar-actions">
          {isAuthenticated ? (
            <button
              type="button"
              className="nav-login"
              onClick={() => navigate('/profile')}
            >
              My Account
            </button>
          ) : (
            <Link
              to="/login"
              className="nav-login"
              onClick={closeMenu}
            >
              Login
            </Link>
          )}

          <button
            type="button"
            className="navbar-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="navbar-links"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>

      <ul
        id="navbar-links"
        className={`navbar-links ${menuOpen ? 'menu-open' : ''}`}
      >
        <li><Link to="/" onClick={closeMenu}>Home</Link></li>
        <li><Link to="/trains" onClick={closeMenu}>Trains</Link></li>
        <li><Link to="/platforms" onClick={closeMenu}>Platforms</Link></li>
        <li><Link to="/facilities" onClick={closeMenu}>Facilities</Link></li>
        <li><Link to="/routes" onClick={closeMenu}>Routes</Link></li>
        <li><Link to="/announcements" onClick={closeMenu}>Announcements</Link></li>
        <li><Link to="/nearby-services" onClick={closeMenu}>Nearby Services</Link></li>
        <li><Link to="/emergency" onClick={closeMenu}>Emergency</Link></li>
        <li><Link to="/about" onClick={closeMenu}>About</Link></li>

        {isAuthenticated ? (
          <>
            {user?.role === 'admin' && (
              <li>
                <Link to="/admin" onClick={closeMenu}>
                  Admin Dashboard
                </Link>
              </li>
            )}

            <li>
              <Link to="/profile" onClick={closeMenu}>
                My Account
              </Link>
            </li>

            <li>
              <button
                type="button"
                className="nav-logout"
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          </>
        ) : (
          <li>
            <Link to="/register" onClick={closeMenu}>Register</Link>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
