
import { useEffect, useState } from 'react';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './PlatformManagement.css';

const emptyForm = {
  platformNumber: '',
  platformName: '',
  usage: '',
  facilities: '',
  status: 'Unknown',
  notes: '',
  source: '',
  lastVerifiedAt: ''
};

function PlatformManagement() {
  const { token } = useAuth();

  const authConfig = {
    headers: { Authorization: `Bearer ${token}` }
  };

  const [platforms, setPlatforms] = useState([]);
  const [form, setForm] = useState({ ...emptyForm });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchPlatforms = async () => {
    try {
      setLoading(true);
      const response = await API.get('/platforms');
      setPlatforms(response.data.data || []);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load platforms.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlatforms();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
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

  const handleEdit = (platform) => {
    setMessage('');
    setError('');

    setForm({
      platformNumber: platform.platformNumber ?? '',
      platformName: platform.platformName || '',
      usage: platform.usage || '',
      facilities: (platform.facilities || []).join(', '),
      status: platform.status || 'Unknown',
      notes: platform.notes || '',
      source: platform.source || '',
      lastVerifiedAt: platform.lastVerifiedAt
        ? new Date(platform.lastVerifiedAt).toISOString().slice(0, 10)
        : ''
    });

    setEditingId(platform._id);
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
      platformNumber: Number(form.platformNumber),
      facilities: form.facilities
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      lastVerifiedAt: form.lastVerifiedAt || null
    };

    try {
      if (editingId) {
        await API.put(`/platforms/${editingId}`, payload, authConfig);
        setMessage('Platform updated successfully.');
      } else {
        await API.post('/platforms', payload, authConfig);
        setMessage('Platform added successfully.');
      }

      resetForm();
      await fetchPlatforms();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to save platform information.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (platform) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete Platform ${platform.platformNumber}?`
    );

    if (!confirmed) return;

    setMessage('');
    setError('');

    try {
      await API.delete(`/platforms/${platform._id}`, authConfig);
      setMessage('Platform deleted successfully.');

      if (editingId === platform._id) {
        resetForm();
      }

      await fetchPlatforms();
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to delete platform.'
      );
    }
  };

  return (
    <main className="platform-management">
      <section className="platform-management-header">
        <div>
          <p className="platform-eyebrow">STATION360 ADMINISTRATION</p>
          <h1>Platform Management</h1>
          <p>Manage platform information and operational status.</p>
        </div>

        <button className="platform-add-button" onClick={handleAdd}>
          + Add Platform
        </button>
      </section>

      {message && <div className="platform-success">{message}</div>}
      {error && <div className="platform-error">{error}</div>}

      {showForm && (
        <section className="platform-form-section">
          <div className="platform-form-heading">
            <h2>{editingId ? 'Edit Platform' : 'Add New Platform'}</h2>
            <button type="button" onClick={resetForm}>
              Close
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="platform-form-grid">
              <label>
                Platform Number *
                <input
                  type="number"
                  name="platformNumber"
                  min="1"
                  required
                  value={form.platformNumber}
                  onChange={handleChange}
                  placeholder="Example: 1"
                />
              </label>

              <label>
                Platform Name
                <input
                  name="platformName"
                  value={form.platformName}
                  onChange={handleChange}
                  placeholder="Platform name"
                />
              </label>

              <label>
                Usage
                <input
                  name="usage"
                  value={form.usage}
                  onChange={handleChange}
                  placeholder="Example: Suburban trains"
                />
              </label>

              <label>
                Operational Status
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option>Operational</option>
                  <option>Under Maintenance</option>
                  <option>Temporarily Closed</option>
                  <option>Unknown</option>
                </select>
              </label>

              <label className="platform-full-width">
                Facilities (comma-separated)
                <input
                  name="facilities"
                  value={form.facilities}
                  onChange={handleChange}
                  placeholder="Example: Seating, Display Board, Shelter"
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

              <label className="platform-full-width">
                Additional Notes
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Enter additional platform information"
                  rows="3"
                />
              </label>
            </div>

            <div className="platform-form-actions">
              <button type="button" className="platform-cancel-button" onClick={resetForm}>
                Cancel
              </button>

              <button type="submit" disabled={saving}>
                {saving
                  ? 'Saving...'
                  : editingId
                    ? 'Update Platform'
                    : 'Save Platform'}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="platform-list-section">
        <div className="platform-list-heading">
          <div>
            <h2>All Platforms</h2>
            <p>{platforms.length} platform(s) stored in Station360</p>
          </div>
        </div>

        {loading ? (
          <p className="platform-loading">Loading platforms...</p>
        ) : platforms.length === 0 ? (
          <div className="platform-empty">
            <h3>No platforms found</h3>
            <p>Add your first platform to get started.</p>
          </div>
        ) : (
          <div className="platform-table-wrapper">
            <table className="platform-table">
              <thead>
                <tr>
                  <th>Number</th>
                  <th>Platform Name</th>
                  <th>Usage</th>
                  <th>Status</th>
                  <th>Facilities</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {platforms.map((platform) => (
                  <tr key={platform._id}>
                    <td>Platform {platform.platformNumber}</td>
                    <td>{platform.platformName || '—'}</td>
                    <td>{platform.usage || '—'}</td>
                    <td>
                      <span className={`platform-status ${
                        platform.status === 'Operational'
                          ? 'status-operational'
                          : platform.status === 'Under Maintenance'
                            ? 'status-maintenance'
                            : platform.status === 'Temporarily Closed'
                              ? 'status-closed'
                              : 'status-unknown'
                      }`}>
                        {platform.status}
                      </span>
                    </td>
                    <td>{platform.facilities?.join(', ') || '—'}</td>
                    <td>
                      <div className="platform-actions">
                        <button
                          className="platform-edit-button"
                          onClick={() => handleEdit(platform)}
                        >
                          Edit
                        </button>
                        <button
                          className="platform-delete-button"
                          onClick={() => handleDelete(platform)}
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

export default PlatformManagement;
