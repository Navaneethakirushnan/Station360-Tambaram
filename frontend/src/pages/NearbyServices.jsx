
import { useState } from 'react';
import nearbyServices from '../data/nearbyServices';
import './NearbyServices.css';

function NearbyServices() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    ...new Set(nearbyServices.map((item) => item.category))
  ];

  const filteredServices = nearbyServices.filter((service) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      service.name.toLowerCase().includes(search) ||
      service.description.toLowerCase().includes(search) ||
      service.category.toLowerCase().includes(search);

    const matchesCategory =
      selectedCategory === 'all' ||
      service.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleClear = () => {
    setSearchTerm('');
    setSelectedCategory('all');
  };

  return (
    <section className="nearby-page">
      <div className="nearby-heading">
        <span className="nearby-section-label">EXPLORE THE AREA</span>
        <h1>Nearby Services</h1>
        <p>
          Discover useful services and facilities around
          Tambaram Railway Station.
        </p>
      </div>

      <div className="nearby-summary">
        <div className="nearby-summary-card">
          <span>Total Service Categories</span>
          <h2>{nearbyServices.length}</h2>
        </div>

        <div className="nearby-summary-card">
          <span>Service Types</span>
          <h2>{categories.length}</h2>
        </div>

        <div className="nearby-summary-card">
          <span>Location</span>
          <h2>Tambaram</h2>
        </div>
      </div>

      <div className="nearby-controls">
        <input
          type="text"
          placeholder="Search nearby services..."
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

      <div className="nearby-grid">
        {filteredServices.length === 0 ? (
          <p className="nearby-empty">
            No services found. Try another search.
          </p>
        ) : (
          filteredServices.map((service) => (
            <article className="nearby-card" key={service.id}>
              <div className="nearby-card-top">
                <span className="nearby-category">
                  {service.category}
                </span>
              </div>

              <h2>{service.name}</h2>

              <p className="nearby-description">
                {service.description}
              </p>

              <div className="nearby-detail">
                <span>Location</span>
                <strong>{service.address}</strong>
              </div>

              <div className="nearby-detail">
                <span>Distance</span>
                <strong>{service.distance}</strong>
              </div>

              <div className="nearby-detail">
                <span>Contact</span>
                <strong>{service.contact}</strong>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default NearbyServices;
