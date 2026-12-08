
import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import './BookTicket.css';

function BookTicket() {
  const { trainId } = useParams();
  const navigate = useNavigate();
  const { token } = useAuth();

  const [train, setTrain] = useState(null);
  const [journeyDate, setJourneyDate] = useState('');
  const [passengers, setPassengers] = useState([
    { name: '', age: '', gender: 'Male' }
  ]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTrain = async () => {
      try {
        const response = await API.get(`/trains/${trainId}`);
        setTrain(response.data.data);
      } catch (err) {
        setError('Unable to load train information.');
      } finally {
        setLoading(false);
      }
    };

    fetchTrain();
  }, [trainId]);

  const today = new Date();
  const minimumDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0')
  ].join('-');

  const updatePassenger = (index, field, value) => {
    setPassengers((current) =>
      current.map((passenger, i) =>
        i === index ? { ...passenger, [field]: value } : passenger
      )
    );
  };

  const addPassenger = () => {
    if (passengers.length < 6) {
      setPassengers((current) => [
        ...current,
        { name: '', age: '', gender: 'Male' }
      ]);
    }
  };

  const removePassenger = (index) => {
    if (passengers.length > 1) {
      setPassengers((current) =>
        current.filter((_, i) => i !== index)
      );
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!journeyDate) {
      setError('Please select your journey date.');
      return;
    }

    for (const passenger of passengers) {
      const age = Number(passenger.age);

      if (!passenger.name.trim()) {
        setError('Please enter every passenger name.');
        return;
      }

      if (!Number.isInteger(age) || age < 1 || age > 120) {
        setError('Passenger age must be between 1 and 120.');
        return;
      }
    }

    setSubmitting(true);

    try {
      const response = await API.post(
        '/bookings',
        {
          trainId: train._id,
          source: train.source,
          destination: train.destination,
          journeyDate,
          passengers: passengers.map((passenger) => ({
            name: passenger.name.trim(),
            age: Number(passenger.age),
            gender: passenger.gender
          }))
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      navigate(`/my-bookings/${response.data.data._id}`);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Booking could not be completed. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <section className="booking-page">Loading train information...</section>;
  }

  if (!train) {
    return (
      <section className="booking-page">
        <h2>Train Not Found</h2>
        <p>{error}</p>
        <Link to="/trains">Back to Train Information</Link>
      </section>
    );
  }

  return (
    <section className="booking-page">
      <Link to={`/trains/${trainId}`} className="booking-back-link">
        ← Back to Train Details
      </Link>

      <div className="booking-heading">
        <h1>Book Your Journey</h1>
        <p>Enter your journey date and passenger details.</p>
      </div>

      <div className="booking-train-summary">
        <h2>{train.trainName}</h2>
        <p>Train Number: {train.trainNumber}</p>

        <div className="booking-route">
          <div>
            <small>FROM</small>
            <h3>{train.source}</h3>
            <p>{train.departure}</p>
          </div>

          <span>→</span>

          <div>
            <small>TO</small>
            <h3>{train.destination}</h3>
            <p>{train.arrival}</p>
          </div>
        </div>
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>
        <div className="booking-section">
          <h2>Journey Details</h2>

          <label htmlFor="journeyDate">Journey Date</label>
          <input
            id="journeyDate"
            type="date"
            min={minimumDate}
            value={journeyDate}
            onChange={(event) => setJourneyDate(event.target.value)}
            required
          />
        </div>

        <div className="booking-section">
          <div className="passenger-heading">
            <div>
              <h2>Passenger Details</h2>
              <p>Add between 1 and 6 passengers.</p>
            </div>

            <span>{passengers.length}/6</span>
          </div>

          {passengers.map((passenger, index) => (
            <div className="passenger-card" key={index}>
              <div className="passenger-card-heading">
                <h3>Passenger {index + 1}</h3>

                {passengers.length > 1 && (
                  <button
                    type="button"
                    className="remove-passenger"
                    onClick={() => removePassenger(index)}
                  >
                    Remove
                  </button>
                )}
              </div>

              <label htmlFor={`name-${index}`}>Full Name</label>
              <input
                id={`name-${index}`}
                type="text"
                value={passenger.name}
                onChange={(event) =>
                  updatePassenger(index, 'name', event.target.value)
                }
                placeholder="Enter passenger name"
                maxLength={60}
                required
              />

              <div className="passenger-fields">
                <div>
                  <label htmlFor={`age-${index}`}>Age</label>
                  <input
                    id={`age-${index}`}
                    type="number"
                    min="1"
                    max="120"
                    value={passenger.age}
                    onChange={(event) =>
                      updatePassenger(index, 'age', event.target.value)
                    }
                    placeholder="Age"
                    required
                  />
                </div>

                <div>
                  <label htmlFor={`gender-${index}`}>Gender</label>
                  <select
                    id={`gender-${index}`}
                    value={passenger.gender}
                    onChange={(event) =>
                      updatePassenger(index, 'gender', event.target.value)
                    }
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>
          ))}

          {passengers.length < 6 && (
            <button
              type="button"
              className="add-passenger"
              onClick={addPassenger}
            >
              + Add Passenger
            </button>
          )}
        </div>

        {error && (
          <div className="booking-error" role="alert">
            {error}
          </div>
        )}

        <div className="booking-disclaimer">
          <strong>Important Notice</strong>
          <p>
            This is a simulated booking feature for the Station360 project.
            No actual railway reservation, seat allocation or payment is made.
            The generated ticket is NOT VALID FOR TRAVEL.
          </p>
        </div>

        <button
          type="submit"
          className="confirm-booking-button"
          disabled={submitting}
        >
          {submitting ? 'Processing...' : 'Confirm Simulated Booking'}
        </button>
      </form>
    </section>
  );
}

export default BookTicket;
