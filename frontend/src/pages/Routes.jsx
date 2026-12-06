
import { useState } from 'react';
import routes from '../data/routes';
import './Routes.css';

function Routes() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMode, setSelectedMode] = useState('all');

  const modes = [...new Set(routes.map((route) => route.mode))];

  const filteredRoutes = routes.filter((route) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      route.name.toLowerCase().includes(search) ||
      route.description.toLowerCase().includes(search) ||
      route.via.some((station) =>
        station.toLowerCase().includes(search)
      );

    const matchesMode =
      selectedMode === 'all' || route.mode === selectedMode;

    return matchesSearch && matchesMode;
  });

  const handleClear = () => {
    setSearchTerm('');
    setSelectedMode('all');
  };

  return (
    <section className="routes-page">
      <div className="routes-heading">
        <span className="routes-section-label">TRAVEL CONNECTIVITY</span>
        <h1>Routes & Connectivity</h1>
        <p>
          Explore railway and road connections from Tambaram
          to important destinations around Chennai.
        </p>
      </div>

      <div className="routes-summary">
        <div className="route-summary-card">
          <span>Total Connections</span>
          <h2>{routes.length}</h2>
        </div>

        <div className="route-summary-card">
          <span>Transport Modes</span>
          <h2>{modes.length}</h2>
        </div>

        <div className="route-summary-card">
          <span>Starting Point</span>
          <h2>Tambaram</h2>
        </div>
      </div>

      <div className="routes-controls">
        <input
          type="text"
          placeholder="Search destination or station..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={selectedMode}
          onChange={(e) => setSelectedMode(e.target.value)}
        >
          <option value="all">All Transport Modes</option>
          {modes.map((mode) => (
            <option key={mode} value={mode}>
              {mode}
            </option>
          ))}
        </select>

        <button type="button" onClick={handleClear}>
          Clear Filters
        </button>
      </div>

      <div className="routes-grid">
        {filteredRoutes.length === 0 ? (
          <p className="routes-empty">
            No routes found. Try another search.
          </p>
        ) : (
          filteredRoutes.map((route) => (
            <article className="route-card" key={route.id}>
              <div className="route-card-header">
                <div>
                  <span className="route-origin">FROM TAMBARAM</span>
                  <h2>{route.name}</h2>
                </div>

                <span className="route-mode">{route.mode}</span>
              </div>

              <p className="route-description">
                {route.description}
              </p>

              <div className="route-direction">
                <span>Direction</span>
                <strong>{route.direction}</strong>
              </div>

              <div className="route-via">
                <h3>Connecting Areas</h3>
                <div className="route-stations">
                  <span className="route-station-start">Tambaram</span>

                  {route.via.map((station) => (
                    <span key={station}>{station}</span>
                  ))}

                  <span className="route-station-end">{route.name}</span>
                </div>
              </div>

              <div className="route-duration">
                <span>Travel duration</span>
                <strong>{route.duration}</strong>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default Routes;
