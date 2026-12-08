
import { useEffect, useState } from 'react';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './FacilitiesManagement.css';

const emptyForm = {
  name: '',
  category: '',
  description: '',
  location: '',
  availability: 'Unknown',
  operatingHours: '',
  accessibility: false,
  source: '',
  lastVerifiedAt: ''
};

function FacilitiesManagement() {
  const { token } = useAuth();

  const authConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  const [facilities, setFacilities] = useState([]);
  const [form, setForm] = useState({ ...emptyForm });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchFacilities = async () => {
    try {
      setLoading(true);
      const response = await API.get('/facilities');
      setFacilities(response.data.data || []);
      setError('');
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load facilities.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFacilities();
  }, []);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const resetForm = () => {
    setForm({ ...emptyForm });
    setEditingId(null);
    setShowForm(false);
  };

  const handleAdd = () => {
    setMessage('');
    setError('');
    setForm({ ...emptyForm });
    setEditingId(null);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEdit = (facility) => {
    setMessage('');
    setError('');

    setForm({
      name: facility.name || '',
      category: facility.category || '',
      description: facility.description || '',
      location: facility.location || '',
      availability: facility.availability || 'Unknown',
      operatingHours: facility.operatingHours || '',
      accessibility: facility.accessibility || false,
      source: facility.source || '',
      lastVerifiedAt: facility.lastVerifiedAt
        ? new Date(facility.lastVerifiedAt).toISOString().slice(0, 10)
        : ''
    });

    setEditingId(facility._id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setSaving(true);
    setMessage('');
    setError('');

    const payload = {
      ...form,
      lastVerifiedAt: form.lastVerifiedAt || null
    };

    try {
      if (editingId) {
        await API.put(
          `/facilities/${editingId}`,
          payload,
          authConfig
        );
        setMessage('Facility updated successfully.');
      } else {
        await API.post('/facilities', payload, authConfig);
        setMessage('Facility added successfully.');
      }

      resetForm();
      await fetchFacilities();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to save facility information.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (facility) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${facility.name}?`
    );

    if (!confirmed) return;

    setMessage('');
    setError('');

    try {
      await API.delete(
        `/facilities/${facility._id}`,
        authConfig
      );

      setMessage('Facility deleted successfully.');

      if (editingId === facility._id) {
        resetForm();
      }

      await fetchFacilities();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to delete facility.'
      );
    }
  };

  return (
    <main className="facility-management">

      <section className="facility-management-header">
        <div>
          <p className="facility-eyebrow">
            STATION360 ADMINISTRATION
          </p>
          <h1>Facilities Management</h1>
          <p>
            Manage passenger facilities and their availability.
          </p>
        </div>

        <button
          className="facility-add-button"
          onClick={handleAdd}
        >
          + Add Facility
        </button>
      </section>

      {message && (
        <div className="facility-success">{message}</div>
      )}

      {error && (
        <div className="facility-error">{error}</div>
      )}

      {showForm && (
        <section className="facility-form-section">
          <div className="facility-form-heading">
            <h2>
              {editingId ? 'Edit Facility' : 'Add New Facility'}
            </h2>

            <button type="button" onClick={resetForm}>
              Close
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="facility-form-grid">

              <label>
                Facility Name *
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Example: Waiting Hall"
                  required
                />
              </label>

              <label>
                Category *
                <input
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  placeholder="Example: Passenger Facility"
                  required
                />
              </label>

              <label>
                Location
                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Facility location"
                />
              </label>

              <label>
                Availability
                <select
                  name="availability"
                  value={form.availability}
                  onChange={handleChange}
                >
                  <option>Available</option>
                  <option>Unavailable</option>
                  <option>Under Maintenance</option>
                  <option>Unknown</option>
                </select>
              </label>

              <label>
                Operating Hours
                <input
                  name="operatingHours"
                  value={form.operatingHours}
                  onChange={handleChange}
                  placeholder="Example: 24 Hours"
                />
              </label>

              <label>
                Information Source
                <input
                  name="source"
                  value={form.source}
                  onChange={handleChange}
                  placeholder="Information source"
                />
              </label>

              <label>
                Last Verified Date
                <input
                  type="date"
                  name="lastVerifiedAt"
                  value={form.lastVerifiedAt}
                  onChange={handleChange}
                />
              </label>

              <label className="facility-accessibility">
                <input
                  type="checkbox"
                  name="accessibility"
                  checked={form.accessibility}
                  onChange={handleChange}
                />
                Accessibility support available
              </label>

              <label className="facility-full-width">
                Description
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe the facility..."
                  rows="4"
                />
              </label>

            </div>

            <div className="facility-form-actions">
              <button
                type="button"
                className="facility-cancel-button"
                onClick={resetForm}
              >
                Cancel
              </button>

              <button type="submit" disabled={saving}>
                {saving
                  ? 'Saving...'
                  : editingId
                    ? 'Update Facility'
                    : 'Save Facility'}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="facility-list-section">
        <div className="facility-list-heading">
          <div>
            <h2>All Facilities</h2>
            <p>
              {facilities.length} facility/facilities stored in Station360
            </p>
          </div>
        </div>

        {loading ? (
          <p className="facility-loading">
            Loading facilities...
          </p>
        ) : facilities.length === 0 ? (
          <div className="facility-empty">
            <h3>No facilities found</h3>
            <p>Add your first facility whenever you are ready.</p>
          </div>
        ) : (
          <div className="facility-table-wrapper">
            <table className="facility-table">
              <thead>
                <tr>
                  <th>Facility</th>
                  <th>Category</th>
                  <th>Location</th>
                  <th>Availability</th>
                  <th>Operating Hours</th>
                  <th>Accessibility</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {facilities.map((facility) => (
                  <tr key={facility._id}>
                    <td>{facility.name}</td>
                    <td>{facility.category}</td>
                    <td>{facility.location || '—'}</td>
                    <td>
                      <span className={`facility-status ${
                        facility.availability === 'Available'
                          ? 'facility-available'
                          : facility.availability === 'Unavailable'
                            ? 'facility-unavailable'
                            : facility.availability === 'Under Maintenance'
                              ? 'facility-maintenance'
                              : 'facility-unknown'
                      }`}>
                        {facility.availability}
                      </span>
                    </td>
                    <td>{facility.operatingHours || '—'}</td>
                    <td>
                      {facility.accessibility ? 'Yes' : 'No'}
                    </td>
                    <td>
                      <div className="facility-actions">
                        <button
                          className="facility-edit-button"
                          onClick={() => handleEdit(facility)}
                        >
                          Edit
                        </button>

                        <button
                          className="facility-delete-button"
                          onClick={() => handleDelete(facility)}
                        >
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

export default FacilitiesManagement;
