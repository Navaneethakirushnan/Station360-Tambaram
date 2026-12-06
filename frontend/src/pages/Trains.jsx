
import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Trains.css';
import train from '../data/train';

function Trains() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [sortOrder, setSortOrder] = useState('default');
  const [selectedDestination, setSelectedDestination] = useState('all');
  const [selectedDay, setSelectedDay] = useState('all');

  // Get unique destinations
  const destinations = [
    ...new Set(train.map((item) => item.destination))
  ];

  // Available running days
  const days = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday'
  ];

  // Convert 12-hour time into minutes
  const convertToMinutes = (time) => {
    const match = time.trim().match(
      /^(\d{1,2})[.:](\d{2})\s*(AM|PM)$/i
    );

    if (!match) return 0;

    let hours = Number(match[1]);
    const minutes = Number(match[2]);
    const period = match[3].toUpperCase();

    if (period === 'PM' && hours !== 12) {
      hours += 12;
    }

    if (period === 'AM' && hours === 12) {
      hours = 0;
    }

    return hours * 60 + minutes;
  };

  // Search, filter and sort trains
  const filteredTrains = train
    .filter((item) =>
      (
        item.trainName.toLowerCase().includes(activeSearch.toLowerCase()) ||
        item.trainNumber.toLowerCase().includes(activeSearch.toLowerCase())
      ) &&
      (
        selectedDestination === 'all' ||
        item.destination === selectedDestination
      ) &&
      (
        selectedDay === 'all' ||
        item.runningDays.includes(selectedDay)
      )
    )
    .sort((a, b) => {
      if (sortOrder === 'early') {
        return convertToMinutes(a.departure) - convertToMinutes(b.departure);
      }

      if (sortOrder === 'late') {
        return convertToMinutes(b.departure) - convertToMinutes(a.departure);
      }

      return 0;
    });

  // Search handler
  const handleSearch = () => {
    setActiveSearch(searchTerm.trim());
  };

  // Clear all filters and search
  const handleClearSearch = () => {
    setSearchTerm('');
    setActiveSearch('');
    setSelectedDestination('all');
    setSelectedDay('all');
    setSortOrder('default');
  };

  return (
    <section className="trains">

      {/* Section Heading */}
      <div className="trains-heading">
        <h2>Train Information</h2>
        <p>
          Find train details, schedules and destinations
          from Tambaram Railway Station.
        </p>
      </div>

      {/* Search Section */}
      <div className="train-search">
        <input
          type="text"
          placeholder="Enter train name or train number..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleSearch();
            }
          }}
        />

        <button type="button" onClick={handleSearch}>
          Search Trains
        </button>

        <button type="button" onClick={handleClearSearch}>
          Clear Search
        </button>
      </div>

      {/* Destination Filter */}
      <div className="train-filter">
        <label htmlFor="destination-filter">
          Filter by destination:
        </label>

        <select
          id="destination-filter"
          value={selectedDestination}
          onChange={(e) => setSelectedDestination(e.target.value)}
        >
          <option value="all">All Destinations</option>

          {destinations.map((destination) => (
            <option key={destination} value={destination}>
              {destination}
            </option>
          ))}
        </select>
      </div>

      {/* Running Day Filter */}
      <div className="train-filter">
        <label htmlFor="running-day-filter">
          Filter by running day:
        </label>

        <select
          id="running-day-filter"
          value={selectedDay}
          onChange={(e) => setSelectedDay(e.target.value)}
        >
          <option value="all">All Days</option>

          {days.map((day) => (
            <option key={day} value={day}>
              {day}
            </option>
          ))}
        </select>
      </div>

      {/* Sorting Section */}
      <div className="train-sorting">
        <label htmlFor="sort-trains">
          Sort by departure:
        </label>

        <select
          id="sort-trains"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="default">Default Order</option>
          <option value="early">Earliest First</option>
          <option value="late">Latest First</option>
        </select>
      </div>

      {/* Train Cards */}
      <div className="train-list">

        {filteredTrains.length === 0 && (
          <p className="no-trains">
            No trains found. Please try changing your search or filters.
          </p>
        )}

        {filteredTrains.map((item) => (
          <div className="train-card" key={item.id}>

            {/* Train Card Header */}
            <div className="train-card-header">
              <h3>{item.trainName}</h3>
              <span>{item.trainNumber}</span>
            </div>

            {/* Train Route */}
            <div className="train-route">
              <div>
                <small>FROM</small>
                <h4>{item.source}</h4>
              </div>

              <div className="route-arrow">→</div>

              <div>
                <small>TO</small>
                <h4>{item.destination}</h4>
              </div>
            </div>

            {/* Train Schedule */}
            <div className="train-schedule">
              <div>
                <small>DEPARTURE</small>
                <p>{item.departure}</p>
              </div>

              <div>
                <small>ARRIVAL</small>
                <p>{item.arrival}</p>
              </div>

              <div>
                <small>PLATFORM</small>
                <p>{item.platform}</p>
              </div>
            </div>

            {/* Navigate to Train Details Page */}
            <Link
              to={`/trains/${item.id}`}
              className="view-details-btn"
            >
              View Details
            </Link>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Trains;
