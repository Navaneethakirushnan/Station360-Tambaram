
import { useEffect, useState } from 'react';
import API from '../services/api';
import './NearbyServices.css';

function NearbyServices() {
  const [nearbyServices, setNearbyServices] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchNearbyServices = async () => {
      try {
        const response = await API.get('/nearby-services');

        setNearbyServices(
          Array.isArray(response.data.data) ? response.data.data : []
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load nearby services.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchNearbyServices();
  }, []);

  const categories = [
    ...new Set(nearbyServices.map((item) => item.category))
  ];

  const filteredServices = nearbyServices.filter((service) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      (service.name || '').toLowerCase().includes(search) ||
      (service.description || '').toLowerCase().includes(search) ||
      (service.category || '').toLowerCase().includes(search) ||
      (service.address || '').toLowerCase().includes(search);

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
          <span>Total Services</span>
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

        {loading ? (
          <p className="nearby-empty">
            Loading nearby services...
          </p>
        ) : error ? (
          <p className="nearby-empty">{error}</p>
        ) : filteredServices.length === 0 ? (
          <p className="nearby-empty">
            No services found. Try another search.
          </p>
        ) : (
          filteredServices.map((service) => (
            <article className="nearby-card" key={service._id}>

              <div className="nearby-card-top">
                <span className="nearby-category">
                  {service.category}
                </span>
              </div>

              <h2>{service.name}</h2>

              <p className="nearby-description">
                {service.description || 'No description available.'}
              </p>

              <div className="nearby-detail">
                <span>Location</span>
                <strong>{service.address}</strong>
              </div>

              <div className="nearby-detail">
                <span>Distance</span>
                <strong>
                  {service.distanceFromStation || 'Not specified'}
                </strong>
              </div>

              <div className="nearby-detail">
                <span>Contact</span>
                <strong>
                  {service.contactNumber || 'Not available'}
                </strong>
              </div>

              {service.operatingHours && (
                <div className="nearby-detail">
                  <span>Operating Hours</span>
                  <strong>{service.operatingHours}</strong>
                </div>
              )}

              {service.locationUrl && (
                <div className="nearby-detail">
                  <a
                    href={service.locationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Location →
                  </a>
                </div>
              )}

            </article>
          ))
        )}

      </div>
    </section>
  );
}

export default NearbyServices;

