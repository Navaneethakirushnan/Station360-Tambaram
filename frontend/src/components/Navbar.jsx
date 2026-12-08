
import './Navbar.css';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav>
      <div className="logo">
        <Link to="/">Station360</Link>
      </div>

      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/trains">Trains</Link></li>
        <li><Link to="/platforms">Platforms</Link></li>
        <li><Link to="/facilities">Facilities</Link></li>
        <li><Link to="/routes">Routes</Link></li>
        <li><Link to="/announcements">Announcements</Link></li>
        <li><Link to="/nearby-services">Nearby Services</Link></li>
        <li><Link to="/emergency">Emergency</Link></li>
        <li><Link to="/about">About</Link></li>

        {isAuthenticated ? (
          <>
            {user?.role === 'admin' && (
              <li>
                <Link to="/admin">Admin Dashboard</Link>
              </li>
            )}

            <li>
              <Link to="/profile">My Account</Link>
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
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
