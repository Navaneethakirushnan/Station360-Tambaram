
import { useState } from 'react';
import platforms from '../data/platforms';
import './Platforms.css';

function Platforms() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredPlatforms = platforms.filter((platform) => {
    const matchesSearch =
      platform.platformNumber.toString().includes(searchTerm.trim()) ||
      platform.category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'all' ||
      platform.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleClear = () => {
    setSearchTerm('');
    setSelectedCategory('all');
  };

  return (
    <section className="platforms-page">

      <div className="platforms-heading">
        <span className="section-label">STATION INFORMATION</span>
        <h1>Platform Information</h1>
        <p>
          Explore platform details and facilities at
          Tambaram Railway Station.
        </p>
      </div>

      <div className="platforms-summary">
        <div className="platform-summary-card">
          <span>Total Platforms</span>
          <h2>{platforms.length}</h2>
        </div>

        <div className="platform-summary-card">
          <span>Suburban Platforms</span>
          <h2>
            {platforms.filter(
              (item) => item.category === 'Suburban'
            ).length}
          </h2>
        </div>

        <div className="platform-summary-card">
          <span>Mainline Platforms</span>
          <h2>
            {platforms.filter(
              (item) => item.category === 'Mainline'
            ).length}
          </h2>
        </div>
      </div>

      <div className="platforms-controls">
        <input
          type="text"
          placeholder="Search platform number or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          <option value="Suburban">Suburban</option>
          <option value="Mainline">Mainline</option>
        </select>

        <button type="button" onClick={handleClear}>
          Clear Filters
        </button>
      </div>

      <div className="platforms-grid">
        {filteredPlatforms.length === 0 ? (
          <p className="platforms-empty">
            No platforms found. Try another search.
          </p>
        ) : (
          filteredPlatforms.map((platform) => (
            <article className="platform-card" key={platform.id}>

              <div className="platform-card-header">
                <div className="platform-number">
                  <span>PLATFORM</span>
                  <h2>{platform.platformNumber}</h2>
                </div>

                <span className="platform-category">
                  {platform.category}
                </span>
              </div>

              <p className="platform-description">
                {platform.description}
              </p>

              <div className="platform-card-section">
                <h3>Facilities</h3>

                <div className="platform-facilities">
                  {platform.facilities.map((facility) => (
                    <span key={facility}>{facility}</span>
                  ))}
                </div>
              </div>

              <div className="platform-card-section">
                <h3>Assigned Trains</h3>

                {platform.trains.length > 0 ? (
                  platform.trains.map((train) => (
                    <p key={train}>{train}</p>
                  ))
                ) : (
                  <p className="platform-no-trains">
                    Train assignments are not available.
                  </p>
                )}
              </div>

            </article>
          ))
        )}
      </div>

    </section>
  );
}

export default Platforms;
