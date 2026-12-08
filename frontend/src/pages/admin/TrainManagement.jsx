
import { useEffect, useState } from 'react';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './TrainManagement.css';

const emptyForm = {
  trainNumber: '',
  trainName: '',
  source: '',
  destination: '',
  departure: '',
  arrival: '',
  platform: '',
  journeyDuration: '',
  intermediateStations: '',
  runningDays: []
};

const weekdays = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday'
];

function TrainManagement() {
  const { token } = useAuth();

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  const [trains, setTrains] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchTrains = async () => {
    try {
      setLoading(true);

      const response = await API.get('/trains');

      setTrains(response.data.data || []);
      setError('');
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load trains.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrains();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleRunningDays = (day) => {
    setForm((previous) => ({
      ...previous,
      runningDays: previous.runningDays.includes(day)
        ? previous.runningDays.filter((item) => item !== day)
        : [...previous.runningDays, day]
    }));
  };

  const resetForm = () => {
    setForm({ ...emptyForm, runningDays: [] });
    setEditingId(null);
    setShowForm(false);
  };

  const handleAdd = () => {
    setMessage('');
    setError('');
    setForm({ ...emptyForm, runningDays: [] });
    setEditingId(null);
    setShowForm(true);
  };

  const handleEdit = (train) => {
    setMessage('');
    setError('');

    setForm({
      trainNumber: train.trainNumber || '',
      trainName: train.trainName || '',
      source: train.source || '',
      destination: train.destination || '',
      departure: train.departure || '',
      arrival: train.arrival || '',
      platform: train.platform || '',
      journeyDuration: train.journeyDuration || '',
      intermediateStations: (train.intermediateStations || []).join(', '),
      runningDays: train.runningDays || []
    });

    setEditingId(train._id);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setMessage('');
    setError('');

    const payload = {
      ...form,
      intermediateStations: form.intermediateStations
        .split(',')
        .map((station) => station.trim())
        .filter(Boolean)
    };

    try {
      if (editingId) {
        await API.put(
          `/trains/${editingId}`,
          payload,
          authConfig
        );

        setMessage('Train updated successfully.');
      } else {
        await API.post(
          '/trains',
          payload,
          authConfig
        );

        setMessage('Train added successfully.');
      }

      resetForm();
      await fetchTrains();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to save train information.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (train) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${train.trainName} (${train.trainNumber})?`
    );

    if (!confirmed) return;

    setMessage('');
    setError('');

    try {
      await API.delete(
        `/trains/${train._id}`,
        authConfig
      );

      setMessage('Train deleted successfully.');

      if (editingId === train._id) {
        resetForm();
      }

      await fetchTrains();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to delete train.'
      );
    }
  };

  return (
    <main className="train-management">
      <div className="train-management-header">
        <div>
          <p className="admin-eyebrow">STATION360 ADMINISTRATION</p>
          <h1>Train Management</h1>
          <p>Manage train schedules and route information.</p>
        </div>

        <button
          className="train-add-button"
          onClick={handleAdd}
        >
          + Add New Train
        </button>
      </div>

      {message && (
        <div className="train-success">{message}</div>
      )}

      {error && (
        <div className="train-error">{error}</div>
      )}

      {showForm && (
        <section className="train-form-section">
          <div className="train-form-heading">
            <h2>{editingId ? 'Edit Train' : 'Add New Train'}</h2>

            <button type="button" onClick={resetForm}>
              Close
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="train-form-grid">
              {[
                ['trainNumber', 'Train Number'],
                ['trainName', 'Train Name'],
                ['source', 'Source'],
                ['destination', 'Destination'],
                ['departure', 'Departure Time'],
                ['arrival', 'Arrival Time'],
                ['platform', 'Platform'],
                ['journeyDuration', 'Journey Duration']
              ].map(([name, label]) => (
                <label key={name}>
                  {label}

                  <input
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    required
                    placeholder={`Enter ${label.toLowerCase()}`}
                  />
                </label>
              ))}
            </div>

            <label className="train-full-field">
              Intermediate Stations

              <input
                name="intermediateStations"
                value={form.intermediateStations}
                onChange={handleChange}
                placeholder="Separate station names with commas"
              />
            </label>

            <div className="train-running-days">
              <strong>Running Days</strong>

              <div>
                {weekdays.map((day) => (
                  <label key={day}>
                    <input
                      type="checkbox"
                      checked={form.runningDays.includes(day)}
                      onChange={() => handleRunningDays(day)}
                    />

                    {day.slice(0, 3)}
                  </label>
                ))}
              </div>
            </div>

            <div className="train-form-actions">
              <button
                type="button"
                className="train-cancel-button"
                onClick={resetForm}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="train-save-button"
                disabled={saving}
              >
                {saving
                  ? 'Saving...'
                  : editingId
                    ? 'Update Train'
                    : 'Save Train'}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="train-table-section">
        <div className="train-table-heading">
          <div>
            <h2>All Trains</h2>
            <p>{trains.length} train records</p>
          </div>
        </div>

        {loading ? (
          <p className="train-empty">Loading trains...</p>
        ) : trains.length === 0 ? (
          <p className="train-empty">No train records found.</p>
        ) : (
          <div className="train-table-wrapper">
            <table className="train-table">
              <thead>
                <tr>
                  <th>Train Number</th>
                  <th>Train Name</th>
                  <th>Source</th>
                  <th>Destination</th>
                  <th>Departure</th>
                  <th>Arrival</th>
                  <th>Platform</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {trains.map((train) => (
                  <tr key={train._id}>
                    <td>{train.trainNumber}</td>
                    <td>{train.trainName}</td>
                    <td>{train.source}</td>
                    <td>{train.destination}</td>
                    <td>{train.departure}</td>
                    <td>{train.arrival}</td>
                    <td>{train.platform}</td>

                    <td>
                      <div className="train-action-buttons">
                        <button onClick={() => handleEdit(train)}>
                          Edit
                        </button>

                        <button onClick={() => handleDelete(train)}>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default TrainManagement;
