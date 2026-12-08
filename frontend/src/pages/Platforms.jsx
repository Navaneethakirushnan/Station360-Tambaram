
import { useEffect, useState } from 'react';
import API from '../services/api';
import './Platforms.css';

function Platforms() {
  const [platforms, setPlatforms] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPlatforms = async () => {
      try {
        const response = await API.get('/platforms');

        setPlatforms(
          Array.isArray(response.data.data) ? response.data.data : []
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load platform information.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPlatforms();
  }, []);

  const filteredPlatforms = platforms.filter((platform) => {
    const category = platform.usage || '';

    const matchesSearch =
      String(platform.platformNumber).includes(searchTerm.trim()) ||
      (platform.platformName || '')
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      category.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'all' ||
      category.toLowerCase().includes(selectedCategory.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  const handleClear = () => {
    setSearchTerm('');
    setSelectedCategory('all');
  };

  const suburbanCount = platforms.filter((platform) =>
    (platform.usage || '').toLowerCase().includes('suburban')
  ).length;

  const mainlineCount = platforms.filter((platform) =>
    (platform.usage || '').toLowerCase().includes('mainline')
  ).length;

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
          <h2>{suburbanCount}</h2>
        </div>

        <div className="platform-summary-card">
          <span>Mainline Platforms</span>
          <h2>{mainlineCount}</h2>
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

        {loading ? (
          <p className="platforms-empty">
            Loading platform information...
          </p>
        ) : error ? (
          <p className="platforms-empty">{error}</p>
        ) : filteredPlatforms.length === 0 ? (
          <p className="platforms-empty">
            No platforms found. Try another search.
          </p>
        ) : (
          filteredPlatforms.map((platform) => (
            <article className="platform-card" key={platform._id}>

              <div className="platform-card-header">
                <div className="platform-number">
                  <span>PLATFORM</span>
                  <h2>{platform.platformNumber}</h2>
                </div>

                <span className="platform-category">
                  {platform.usage || 'Usage not specified'}
                </span>
              </div>

              {platform.platformName && (
                <h3>{platform.platformName}</h3>
              )}

              <p className="platform-description">
                {platform.notes || 'No additional platform information available.'}
              </p>

              <div className="platform-card-section">
                <h3>Facilities</h3>

                <div className="platform-facilities">
                  {platform.facilities?.length > 0 ? (
                    platform.facilities.map((facility, index) => (
                      <span key={`${facility}-${index}`}>
                        {facility}
                      </span>
                    ))
                  ) : (
                    <span>No facilities listed</span>
                  )}
                </div>
              </div>

              <div className="platform-card-section">
                <h3>Platform Status</h3>
                <p>{platform.status || 'Unknown'}</p>
              </div>

            </article>
          ))
        )}

      </div>

    </section>
  );
}

export default Platforms;

