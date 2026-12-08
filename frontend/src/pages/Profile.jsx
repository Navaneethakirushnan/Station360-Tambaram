
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import './Profile.css';

function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return null;
  }

  return (
    <main className="profile-page">
      <section className="profile-card">
        <div className="profile-avatar">
          {user.username?.charAt(0).toUpperCase()}
        </div>

        <h1>My Account</h1>
        <p className="profile-subtitle">
          Welcome to your Station360 passenger account.
        </p>

        <div className="profile-details">
          <div className="profile-detail">
            <span>Username</span>
            <strong>{user.username}</strong>
          </div>

          <div className="profile-detail">
            <span>Email Address</span>
            <strong>{user.email}</strong>
          </div>

          <div className="profile-detail">
            <span>Account Type</span>
            <strong>{user.role === 'admin' ? 'Administrator' : 'Passenger'}</strong>
          </div>
        </div>

        <Link to="/my-bookings" className="profile-bookings-link">
          View My Journeys
        </Link>

        <button className="profile-logout" onClick={handleLogout}>
          Logout
        </button>
      </section>
    </main>
  );
}

export default Profile;
