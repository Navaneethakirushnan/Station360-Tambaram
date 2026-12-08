
import { useEffect, useState } from 'react';
import API from '../services/api';
import './Facilities.css';

function Facilities() {
  const [facilities, setFacilities] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchFacilities = async () => {
      try {
        const response = await API.get('/facilities');

        setFacilities(
          Array.isArray(response.data.data) ? response.data.data : []
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load facility information.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFacilities();
  }, []);

  const categories = [
    ...new Set(facilities.map((item) => item.category))
  ];

  const filteredFacilities = facilities.filter((item) => {
    const matchesSearch =
      (item.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.description || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.location || '').toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'all' ||
      item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleClear = () => {
    setSearchTerm('');
    setSelectedCategory('all');
  };

  const getFacilityIcon = (category) => {
    const value = (category || '').toLowerCase();

    if (value.includes('restroom') || value.includes('toilet')) return '🚻';
    if (value.includes('waiting')) return '🛋️';
    if (value.includes('ticket')) return '🎫';
    if (value.includes('parking')) return '🅿️';
    if (value.includes('food') || value.includes('restaurant')) return '🍽️';
    if (value.includes('water')) return '💧';
    if (value.includes('accessibility')) return '♿';
    if (value.includes('medical') || value.includes('health')) return '🏥';

    return '🤝';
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

        {loading ? (
          <p className="facilities-empty">
            Loading facilities...
          </p>
        ) : error ? (
          <p className="facilities-empty">
            {error}
          </p>
        ) : filteredFacilities.length === 0 ? (
          <p className="facilities-empty">
            No facilities found. Try another search.
          </p>
        ) : (
          filteredFacilities.map((facility) => (
            <article className="facility-card" key={facility._id}>

              <div className="facility-card-top">
                <div className="facility-icon">
                  <span>{getFacilityIcon(facility.category)}</span>
                </div>

                <span className="facility-category">
                  {facility.category}
                </span>
              </div>

              <h2>{facility.name}</h2>

              <p className="facility-description">
                {facility.description || 'No description available.'}
              </p>

              <div className="facility-availability">
                <span>Availability</span>
                <strong>{facility.availability || 'Unknown'}</strong>
              </div>

              {facility.location && (
                <div className="facility-availability">
                  <span>Location</span>
                  <strong>{facility.location}</strong>
                </div>
              )}

              {facility.operatingHours && (
                <div className="facility-availability">
                  <span>Operating Hours</span>
                  <strong>{facility.operatingHours}</strong>
                </div>
              )}

              {facility.accessibility && (
                <div className="facility-availability">
                  <span>Accessibility</span>
                  <strong>Accessible</strong>
                </div>
              )}

            </article>
          ))
        )}

      </div>

    </section>
  );
}

export default Facilities;

