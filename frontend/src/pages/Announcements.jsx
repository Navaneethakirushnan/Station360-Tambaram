
import { useEffect, useState } from 'react';
import API from '../services/api';
import './Announcements.css';

function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const response = await API.get('/announcements');

        const data = Array.isArray(response.data.data)
          ? response.data.data
          : [];

        const now = new Date();

        const activeAnnouncements = data.filter((item) => {
          const isActive = item.status === 'Active';
          const notExpired =
            !item.expiresAt || new Date(item.expiresAt) >= now;

          return isActive && notExpired;
        });

        setAnnouncements(activeAnnouncements);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load announcements.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, []);

  const categories = [
    ...new Set(announcements.map((item) => item.category))
  ];

  const filteredAnnouncements = announcements
    .filter((item) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        (item.title || '').toLowerCase().includes(search) ||
        (item.message || '').toLowerCase().includes(search);

      const matchesCategory =
        selectedCategory === 'all' ||
        item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    })
    .sort(
      (a, b) =>
        new Date(b.publishedAt || 0) -
        new Date(a.publishedAt || 0)
    );

  const handleClear = () => {
    setSearchTerm('');
    setSelectedCategory('all');
  };

  const formatDate = (date) => {
    if (!date) return 'Date unavailable';

    return new Date(date).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <section className="announcements-page">
      <div className="announcements-heading">
        <span className="announcements-section-label">
          STATION NOTICES
        </span>

        <h1>Announcements & Updates</h1>

        <p>
          Stay informed about passenger advisories, train updates
          and important station information.
        </p>
      </div>

      <div className="announcements-summary">
        <div className="announcement-summary-card">
          <span>Total Announcements</span>
          <h2>{announcements.length}</h2>
        </div>

        <div className="announcement-summary-card">
          <span>Important Updates</span>
          <h2>
            {announcements.filter(
              (item) =>
                item.priority === 'High' ||
                item.priority === 'Urgent'
            ).length}
          </h2>
        </div>

        <div className="announcement-summary-card">
          <span>Urgent Alerts</span>
          <h2>
            {announcements.filter(
              (item) => item.priority === 'Urgent'
            ).length}
          </h2>
        </div>
      </div>

      <div className="announcements-controls">
        <input
          type="text"
          placeholder="Search announcements..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="all">All Categories</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <button type="button" onClick={handleClear}>
          Clear Filters
        </button>
      </div>

      <div className="announcements-list">

        {loading ? (
          <p className="announcements-empty">
            Loading announcements...
          </p>
        ) : error ? (
          <p className="announcements-empty">
            {error}
          </p>
        ) : filteredAnnouncements.length === 0 ? (
          <p className="announcements-empty">
            No announcements found.
          </p>
        ) : (
          filteredAnnouncements.map((announcement) => (
            <article
              className="announcement-card"
              key={announcement._id}
            >
              <div className="announcement-card-top">
                <span className="announcement-category">
                  {announcement.category}
                </span>

                <span
                  className={`announcement-priority priority-${(
                    announcement.priority || 'normal'
                  ).toLowerCase()}`}
                >
                  {announcement.priority || 'Normal'}
                </span>
              </div>

              <h2>{announcement.title}</h2>

              <p className="announcement-message">
                {announcement.message}
              </p>

              <div className="announcement-meta">
                <span>
                  {formatDate(announcement.publishedAt)}
                </span>
              </div>
            </article>
          ))
        )}

      </div>
    </section>
  );
}

export default Announcements;

