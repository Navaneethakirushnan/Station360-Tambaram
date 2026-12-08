
import { useEffect, useState } from 'react';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './AnnouncementsManagement.css';

const emptyForm = {
  title: '',
  message: '',
  category: 'General',
  priority: 'Normal',
  status: 'Active',
  publishedAt: '',
  expiresAt: '',
  source: ''
};

function formatDate(date) {
  if (!date) return '—';

  return new Date(date).toLocaleDateString('en-IN');
}

function toDateTimeLocal(date) {
  if (!date) return '';

  const parsedDate = new Date(date);
  const offset = parsedDate.getTimezoneOffset() * 60000;

  return new Date(parsedDate.getTime() - offset)
    .toISOString()
    .slice(0, 16);
}

function AnnouncementsManagement() {
  const { token } = useAuth();

  const [announcements, setAnnouncements] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await API.get('/announcements');

      setAnnouncements(
        Array.isArray(response.data.data) ? response.data.data : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load announcements.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (announcement) => {
    setForm({
      title: announcement.title || '',
      message: announcement.message || '',
      category: announcement.category || 'General',
      priority: announcement.priority || 'Normal',
      status: announcement.status || 'Active',
      publishedAt: toDateTimeLocal(announcement.publishedAt),
      expiresAt: toDateTimeLocal(announcement.expiresAt),
      source: announcement.source || ''
    });

    setEditingId(announcement._id);
    setShowForm(true);
    setError('');
    setSuccess('');

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError('');
      setSuccess('');

      const payload = {
        ...form,
        publishedAt: form.publishedAt || undefined,
        expiresAt: form.expiresAt || undefined
      };

      if (editingId) {
        await API.put(
          `/announcements/${editingId}`,
          payload,
          authConfig
        );

        setSuccess('Announcement updated successfully.');
      } else {
        await API.post(
          '/announcements',
          payload,
          authConfig
        );

        setSuccess('Announcement created successfully.');
      }

      resetForm();
      await fetchAnnouncements();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to save announcement.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this announcement?'
    );

    if (!confirmed) return;

    try {
      setError('');
      setSuccess('');

      await API.delete(
        `/announcements/${id}`,
        authConfig
      );

      setSuccess('Announcement deleted successfully.');
      await fetchAnnouncements();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to delete announcement.'
      );
    }
  };

  return (
    <main className="announcement-management">

      <section className="announcement-header">
        <div>
          <p className="announcement-eyebrow">
            STATION360 ADMINISTRATION
          </p>
          <h1>Announcements Management</h1>
          <p>
            Create and manage station announcements and passenger updates.
          </p>
        </div>

        <button
          type="button"
          className="announcement-add-button"
          onClick={() => {
            resetForm();
            setShowForm(true);
            setError('');
            setSuccess('');
          }}
        >
          + Add Announcement
        </button>
      </section>

      {error && (
        <p className="announcement-error">{error}</p>
      )}

      {success && (
        <p className="announcement-success">{success}</p>
      )}

      {showForm && (
        <section className="announcement-form-section">
          <div className="announcement-form-heading">
            <h2>
              {editingId ? 'Edit Announcement' : 'Add New Announcement'}
            </h2>

            <button
              type="button"
              className="announcement-cancel-button"
              onClick={resetForm}
            >
              Close
            </button>
          </div>

          <form
            className="announcement-form"
            onSubmit={handleSubmit}
          >
            <div className="announcement-form-grid">

              <div className="announcement-field announcement-full">
                <label htmlFor="title">Announcement Title *</label>
                <input
                  id="title"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Enter announcement title"
                  required
                />
              </div>

              <div className="announcement-field announcement-full">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Enter announcement details"
                  rows="4"
                  required
                />
              </div>

              <div className="announcement-field">
                <label htmlFor="category">Category</label>
                <select
                  id="category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                >
                  <option>General</option>
                  <option>Train Update</option>
                  <option>Platform Change</option>
                  <option>Service Disruption</option>
                  <option>Safety</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="announcement-field">
                <label htmlFor="priority">Priority</label>
                <select
                  id="priority"
                  name="priority"
                  value={form.priority}
                  onChange={handleChange}
                >
                  <option>Low</option>
                  <option>Normal</option>
                  <option>High</option>
                  <option>Urgent</option>
                </select>
              </div>

              <div className="announcement-field">
                <label htmlFor="status">Status</label>
                <select
                  id="status"
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option>Active</option>
                  <option>Expired</option>
                </select>
              </div>

              <div className="announcement-field">
                <label htmlFor="publishedAt">Published At</label>
                <input
                  id="publishedAt"
                  type="datetime-local"
                  name="publishedAt"
                  value={form.publishedAt}
                  onChange={handleChange}
                />
              </div>

              <div className="announcement-field">
                <label htmlFor="expiresAt">Expires At</label>
                <input
                  id="expiresAt"
                  type="datetime-local"
                  name="expiresAt"
                  value={form.expiresAt}
                  onChange={handleChange}
                />
              </div>

              <div className="announcement-field announcement-full">
                <label htmlFor="source">Source</label>
                <input
                  id="source"
                  name="source"
                  value={form.source}
                  onChange={handleChange}
                  placeholder="Enter information source"
                />
              </div>

            </div>

            <div className="announcement-form-actions">
              <button
                type="button"
                className="announcement-cancel-button"
                onClick={resetForm}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="announcement-save-button"
                disabled={saving}
              >
                {saving
                  ? 'Saving...'
                  : editingId
                    ? 'Update Announcement'
                    : 'Save Announcement'}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="announcement-table-section">
        <div className="announcement-table-heading">
          <div>
            <h2>All Announcements</h2>
            <p>
              {announcements.length} announcement(s) recorded
            </p>
          </div>
        </div>

        {loading ? (
          <p className="announcement-message">
            Loading announcements...
          </p>
        ) : announcements.length === 0 ? (
          <div className="announcement-empty">
            <span>📢</span>
            <h3>No Announcements Found</h3>
            <p>
              Add an announcement to start managing station updates.
            </p>
          </div>
        ) : (
          <div className="announcement-table-wrapper">
            <table className="announcement-table">
              <thead>
                <tr>
                  <th>Title & Message</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Published</th>
                  <th>Expires</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {announcements.map((announcement) => (
                  <tr key={announcement._id}>
                    <td>
                      <strong>{announcement.title}</strong>
                      <p className="announcement-table-message">
                        {announcement.message}
                      </p>
                    </td>

                    <td>{announcement.category}</td>

                    <td>
                      <span className={`announcement-priority priority-${announcement.priority?.toLowerCase()}`}>
                        {announcement.priority}
                      </span>
                    </td>

                    <td>
                      <span className={`announcement-status status-${announcement.status?.toLowerCase()}`}>
                        {announcement.status}
                      </span>
                    </td>

                    <td>{formatDate(announcement.publishedAt)}</td>
                    <td>{formatDate(announcement.expiresAt)}</td>

                    <td>
                      <div className="announcement-actions">
                        <button
                          type="button"
                          className="announcement-edit-button"
                          onClick={() => handleEdit(announcement)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="announcement-delete-button"
                          onClick={() => handleDelete(announcement._id)}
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

export default AnnouncementsManagement;
