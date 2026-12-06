
import { useState } from 'react';
import facilities from '../data/facilities';
import './Facilities.css';

function Facilities() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    ...new Set(facilities.map((item) => item.category))
  ];

  const filteredFacilities = facilities.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'all' ||
      item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleClear = () => {
    setSearchTerm('');
    setSelectedCategory('all');
  };

  return (
    <section className="facilities-page">

      <div className="facilities-heading">
        <span className="section-label">STATION SERVICES</span>
        <h1>Facilities & Amenities</h1>
        <p>
          Explore passenger facilities and services available
          at Tambaram Railway Station.
        </p>
      </div>

      <div className="facilities-summary">
        <div className="facility-summary-card">
          <span>Total Facilities</span>
          <h2>{facilities.length}</h2>
        </div>

        <div className="facility-summary-card">
          <span>Categories</span>
          <h2>{categories.length}</h2>
        </div>

        <div className="facility-summary-card">
          <span>Passenger Services</span>
          <h2>Explore</h2>
        </div>
      </div>

      <div className="facilities-controls">
        <input
          type="text"
          placeholder="Search facilities..."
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

      <div className="facilities-grid">
        {filteredFacilities.length === 0 ? (
          <p className="facilities-empty">
            No facilities found. Try another search.
          </p>
        ) : (
          filteredFacilities.map((facility) => (
            <article className="facility-card" key={facility.id}>

              <div className="facility-card-top">
                <div className="facility-icon">
                  <span>{facility.icon === 'sofa' ? '🛋️' :
                    facility.icon === 'bath' ? '🚻' :
                    facility.icon === 'ticket' ? '🎫' :
                    facility.icon === 'car' ? '🅿️' :
                    facility.icon === 'utensils' ? '🍽️' :
                    facility.icon === 'droplet' ? '💧' :
                    facility.icon === 'accessibility' ? '♿' : '🤝'}</span>
                </div>

                <span className="facility-category">
                  {facility.category}
                </span>
              </div>

              <h2>{facility.name}</h2>

              <p className="facility-description">
                {facility.description}
              </p>

              <div className="facility-availability">
                <span>Availability</span>
                <strong>{facility.availability}</strong>
              </div>

            </article>
          ))
        )}
      </div>

    </section>
  );
}

export default Facilities;
