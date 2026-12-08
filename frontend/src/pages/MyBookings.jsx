
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import './MyBookings.css';

function MyBookings() {
  const { token } = useAuth();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancellingId, setCancellingId] = useState(null);

  const fetchBookings = async () => {
    try {
      setError('');

      const response = await API.get('/bookings/my-bookings', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setBookings(response.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load your journeys.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchBookings();
    }
  }, [token]);

  const handleCancel = async (bookingId) => {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this simulated booking?'
    );

    if (!confirmed) return;

    try {
      setCancellingId(bookingId);

      await API.put(
        `/bookings/${bookingId}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      await fetchBookings();
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to cancel this booking.'
      );
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) {
    return <div className="bookings-message">Loading your journeys...</div>;
  }

  return (
    <main className="my-bookings-page">
      <div className="bookings-container">
        <h1>My Journeys</h1>

        <p className="bookings-subtitle">
          View and manage your simulated bookings.
        </p>

        <div className="booking-disclaimer">
          SIMULATED BOOKINGS – NOT VALID FOR TRAVEL
        </div>

        {error && <div className="booking-error">{error}</div>}

        {bookings.length === 0 ? (
          <div className="empty-bookings">
            <h2>No Journeys Yet</h2>
            <p>You haven't created any bookings yet.</p>
            <Link to="/trains">Explore Trains</Link>
          </div>
        ) : (
          <div className="bookings-list">
            {bookings.map((booking) => {
              const status = booking.status || booking.bookingStatus;

              return (
                <article className="booking-card" key={booking._id}>
                  <div className="booking-header">
                    <div>
                      <h2>{booking.trainName}</h2>
                      <p>Train No: {booking.trainNumber}</p>
                    </div>

                    <span
                      className={`booking-status ${
                        status === 'Cancelled' ? 'cancelled' : 'confirmed'
                      }`}
                    >
                      {status}
                    </span>
                  </div>

                  <div className="booking-route">
                    <div>
                      <span>From</span>
                      <strong>{booking.source}</strong>
                    </div>

                    <div className="booking-route-arrow">→</div>

                    <div>
                      <span>To</span>
                      <strong>{booking.destination}</strong>
                    </div>
                  </div>

                  <div className="booking-information">
                    <p>
                      <strong>Journey Date:</strong>{' '}
                      {new Date(booking.journeyDate).toLocaleDateString('en-IN')}
                    </p>

                    <p>
                      <strong>Booking Reference:</strong>{' '}
                      {booking.bookingReference}
                    </p>

                    <p>
                      <strong>Passengers:</strong>{' '}
                      {booking.passengers?.length || 0}
                    </p>
                  </div>

                  <div className="booking-footer">
                    <span>SIMULATED – NOT VALID FOR TRAVEL</span>

                    <div className="booking-actions">
                      <Link
                        to={`/my-bookings/${booking._id}`}
                        className="view-ticket-button"
                      >
                        View Ticket
                      </Link>

                      {status !== 'Cancelled' && (
                        <button
                          type="button"
                          onClick={() => handleCancel(booking._id)}
                          disabled={cancellingId === booking._id}
                        >
                          {cancellingId === booking._id
                            ? 'Cancelling...'
                            : 'Cancel Booking'}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

export default MyBookings;
