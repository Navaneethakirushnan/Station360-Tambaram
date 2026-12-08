
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import './AdminDashboard.css';

function AdminDashboard() {
  const { user, token } = useAuth();

  const [stats, setStats] = useState({
    trains: 0,
    platforms: 0,
    facilities: 0,
    announcements: 0,
    nearbyServices: 0,
    emergencyContacts: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const endpoints = [
          '/trains',
          '/platforms',
          '/facilities',
          '/announcements',
          '/nearby-services',
          '/emergency-contacts'
        ];

        const responses = await Promise.all(
          endpoints.map((endpoint) =>
            API.get(endpoint, {
              headers: {
                Authorization: `Bearer ${token}`
              }
            })
          )
        );

        const getCount = (response) => {
          const data = response.data.data;
          return Array.isArray(data) ? data.length : 0;
        };

        setStats({
          trains: getCount(responses[0]),
          platforms: getCount(responses[1]),
          facilities: getCount(responses[2]),
          announcements: getCount(responses[3]),
          nearbyServices: getCount(responses[4]),
          emergencyContacts: getCount(responses[5])
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load dashboard information.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOverview();
  }, [token]);

  const cards = [
    { title: 'Trains', value: stats.trains, icon: '🚆' },
    { title: 'Platforms', value: stats.platforms, icon: '🚉' },
    { title: 'Facilities', value: stats.facilities, icon: '🏢' },
    { title: 'Announcements', value: stats.announcements, icon: '📢' },
    { title: 'Nearby Services', value: stats.nearbyServices, icon: '📍' },
    { title: 'Emergency Contacts', value: stats.emergencyContacts, icon: '🚨' }
  ];

  const modules = [
    {
      title: 'Train Management',
      description: 'Add, update and remove train information.',
      icon: '🚆',
      link: '/admin/trains',
      action: 'Manage Trains'
    },
    {
      title: 'Station & Platforms',
      description: 'Manage station details and platform information.',
      icon: '🚉',
      link: '/admin/platforms',
      action: 'Manage Platforms'
    },
    {
      title: 'Facilities',
      description: 'Maintain passenger facilities and services.',
      icon: '🏢',
      link: '/admin/facilities',
      action: 'Manage Facilities'
    },
    {
      title: 'Announcements',
      description: 'Publish and manage station announcements.',
      icon: '📢',
      link: '/admin/announcements',
      action: 'Manage Announcements'
    },
    {
      title: 'Nearby Services',
      description: 'Manage nearby passenger services.',
      icon: '📍',
      link: '/admin/nearby-services',
      action: 'Manage Nearby Services'
    },
    {
      title: 'Emergency Contacts',
      description: 'Add, update and remove emergency contact details.',
      icon: '🚨',
      link: '/admin/emergency-contacts',
      action: 'Manage Emergency Contacts'
    },
    {
      title: 'Booking Overview',
      description: 'Review simulated passenger bookings.',
      icon: '🎫',
      link: '/admin/bookings',
      action: 'View Bookings'
    }
  ];

  return (
    <main className="admin-dashboard">

      <section className="admin-welcome">
        <div>
          <p className="admin-eyebrow">STATION360 MANAGEMENT</p>
          <h1>Admin Dashboard</h1>
          <p>
            Manage station information and passenger services from one place.
          </p>
        </div>

        <div className="admin-user">
          <span className="admin-avatar">A</span>
          <div>
            <strong>{user?.username || 'Administrator'}</strong>
            <span>Administrator</span>
          </div>
        </div>
      </section>

      <section className="admin-overview">
        <div className="admin-section-heading">
          <div>
            <h2>Station Overview</h2>
            <p>Current information stored in Station360.</p>
          </div>
        </div>

        {loading ? (
          <p className="admin-message">
            Loading dashboard information...
          </p>
        ) : error ? (
          <p className="admin-error">{error}</p>
        ) : (
          <div className="admin-stats-grid">
            {cards.map((card) => (
              <article
                className="admin-stat-card"
                key={card.title}
              >
                <span className="admin-stat-icon">
                  {card.icon}
                </span>
                <div>
                  <p>{card.title}</p>
                  <h3>{card.value}</h3>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="admin-management">
        <h2>Management Modules</h2>
        <p>
          Administrative tools for managing Station360 information.
        </p>

        <div className="admin-module-grid">
          {modules.map((module) => {
            const content = (
              <>
                <span>{module.icon}</span>
                <h3>{module.title}</h3>
                <p>{module.description}</p>
                <small>
                  {module.action || 'Coming Soon'}
                  {module.link ? ' →' : ''}
                </small>
              </>
            );

            return module.link ? (
              <Link
                key={module.title}
                to={module.link}
                className="admin-module-card admin-module-link"
              >
                {content}
              </Link>
            ) : (
              <article
                key={module.title}
                className="admin-module-card"
              >
                {content}
              </article>
            );
          })}
        </div>
      </section>

    </main>
  );
}

export default AdminDashboard;


