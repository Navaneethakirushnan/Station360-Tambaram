
import { useEffect, useMemo, useState } from 'react';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './BookingManagement.css';

function BookingManagement() {
  const { token } = useAuth();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await API.get('/bookings/admin/all', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        setBookings(response.data.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message || 'Unable to load bookings.'
        );
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchBookings();
    } else {
      setLoading(false);
      setError('Admin authentication is required.');
    }
  }, [token]);

  const filteredBookings = useMemo(() => {
    const query = search.toLowerCase().trim();

    return bookings.filter((booking) => {
      const matchesStatus =
        statusFilter === 'All' ||
        booking.bookingStatus === statusFilter;

      const passengerNames = (booking.passengers || [])
        .map((passenger) => passenger.name)
        .join(' ');

      const matchesSearch = [
        booking.bookingReference,
        booking.trainNumber,
        booking.trainName,
        booking.source,
        booking.destination,
        booking.user?.username,
        booking.user?.email,
        passengerNames
      ]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query));

      return matchesStatus && matchesSearch;
    });
  }, [bookings, search, statusFilter]);

  const confirmedCount = bookings.filter(
    (booking) => booking.bookingStatus === 'Confirmed'
  ).length;

  const cancelledCount = bookings.filter(
    (booking) => booking.bookingStatus === 'Cancelled'
  ).length;

  const formatDate = (date) => {
    if (!date) return '—';

    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <section className="booking-management-page">
      <div className="booking-management-header">
        <div>
          <span className="booking-management-label">
            ADMINISTRATION
          </span>
          <h1>Booking Overview</h1>
          <p>Monitor and review passenger simulated bookings.</p>
        </div>
      </div>

      <div className="booking-management-stats">
        <div className="booking-stat-card">
          <span>Total Bookings</span>
          <strong>{bookings.length}</strong>
        </div>

        <div className="booking-stat-card">
          <span>Confirmed</span>
          <strong>{confirmedCount}</strong>
        </div>

        <div className="booking-stat-card">
          <span>Cancelled</span>
          <strong>{cancelledCount}</strong>
        </div>
      </div>

      <div className="booking-management-toolbar">
        <input
          type="text"
          placeholder="Search reference, train or passenger..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Bookings</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      {loading ? (
        <p className="booking-management-message">
          Loading bookings...
        </p>
      ) : error ? (
        <p className="booking-management-error">{error}</p>
      ) : filteredBookings.length === 0 ? (
        <p className="booking-management-message">
          No bookings found.
        </p>
      ) : (
        <div className="booking-management-table-wrapper">
          <table className="booking-management-table">
            <thead>
              <tr>
                <th>Booking Reference</th>
                <th>Passenger Account</th>
                <th>Train</th>
                <th>Journey Date</th>
                <th>Passengers</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredBookings.map((booking) => (
                <tr key={booking._id}>
                  <td>{booking.bookingReference}</td>

                  <td>
                    <strong>{booking.user?.username || 'Unknown'}</strong>
                    <small>{booking.user?.email || '—'}</small>
                  </td>

                  <td>
                    <strong>{booking.trainNumber}</strong>
                    <small>{booking.trainName}</small>
                  </td>

                  <td>{formatDate(booking.journeyDate)}</td>

                  <td>{booking.passengers?.length || 0}</td>

                  <td>
                    <span
                      className={`booking-status ${
                        booking.bookingStatus === 'Confirmed'
                          ? 'booking-status-confirmed'
                          : 'booking-status-cancelled'
                      }`}
                    >
                      {booking.bookingStatus}
                    </span>
                  </td>

                  <td>
                    <button
                      className="booking-view-button"
                      onClick={() => setSelectedBooking(booking)}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selectedBooking && (
        <div
          className="booking-modal-overlay"
          onClick={() => setSelectedBooking(null)}
        >
          <div
            className="booking-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="booking-modal-header">
              <h2>Booking Details</h2>
              <button
                onClick={() => setSelectedBooking(null)}
                aria-label="Close booking details"
              >
                ×
              </button>
            </div>

            <div className="booking-modal-content">
              <p>
                <strong>Reference:</strong>{' '}
                {selectedBooking.bookingReference}
              </p>
              <p>
                <strong>Account:</strong>{' '}
                {selectedBooking.user?.username || 'Unknown'}
              </p>
              <p>
                <strong>Email:</strong>{' '}
                {selectedBooking.user?.email || '—'}
              </p>
              <p>
                <strong>Train:</strong>{' '}
                {selectedBooking.trainNumber} - {selectedBooking.trainName}
              </p>
              <p>
                <strong>Route:</strong>{' '}
                {selectedBooking.source} → {selectedBooking.destination}
              </p>
              <p>
                <strong>Journey Date:</strong>{' '}
                {formatDate(selectedBooking.journeyDate)}
              </p>
              <p>
                <strong>Booking Status:</strong>{' '}
                {selectedBooking.bookingStatus}
              </p>
              <p>
                <strong>Booking Type:</strong>{' '}
                {selectedBooking.bookingType}
              </p>

              <h3>Passenger Details</h3>

              {selectedBooking.passengers?.map((passenger, index) => (
                <div className="booking-passenger-detail" key={index}>
                  <strong>Passenger {index + 1}</strong>
                  <p>Name: {passenger.name}</p>
                  <p>Age: {passenger.age}</p>
                  <p>Gender: {passenger.gender}</p>
                </div>
              ))}

              <div className="booking-simulated-notice">
                SIMULATED – NOT VALID FOR TRAVEL
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default BookingManagement;
