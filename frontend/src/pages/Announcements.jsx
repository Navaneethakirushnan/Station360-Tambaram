
import { useState } from 'react';
import announcements from '../data/announcements';
import './Announcements.css';

function Announcements() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    ...new Set(announcements.map((item) => item.category))
  ];

  const filteredAnnouncements = announcements
    .filter((item) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        item.title.toLowerCase().includes(search) ||
        item.message.toLowerCase().includes(search);

      const matchesCategory =
        selectedCategory === 'all' ||
        item.category === selectedCategory;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const handleClear = () => {
    setSearchTerm('');
    setSelectedCategory('all');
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
              (item) => item.priority === 'Important'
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
        {filteredAnnouncements.length === 0 ? (
          <p className="announcements-empty">
            No announcements found.
          </p>
        ) : (
          filteredAnnouncements.map((announcement) => (
            <article
              className="announcement-card"
              key={announcement.id}
            >
              <div className="announcement-card-top">
                <span className="announcement-category">
                  {announcement.category}
                </span>

                <span
                  className={`announcement-priority priority-${announcement.priority.toLowerCase()}`}
                >
                  {announcement.priority}
                </span>
              </div>

              <h2>{announcement.title}</h2>

              <p className="announcement-message">
                {announcement.message}
              </p>

              <div className="announcement-meta">
                <span>{announcement.date}</span>
                <span>{announcement.time}</span>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default Announcements;
