
import { useEffect, useState } from 'react';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './EmergencyContactsManagement.css';

const emptyForm = {
  name: '',
  category: '',
  phoneNumber: '',
  description: '',
  availability: 'Unknown',
  location: '',
  source: '',
  lastVerifiedAt: ''
};

function formatDate(date) {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-IN');
}

function EmergencyContactsManagement() {
  const { token } = useAuth();

  const [contacts, setContacts] = useState([]);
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

  const fetchContacts = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await API.get('/emergency-contacts');

      setContacts(
        Array.isArray(response.data.data) ? response.data.data : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load emergency contacts.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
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

  const handleEdit = (contact) => {
    setForm({
      name: contact.name || '',
      category: contact.category || '',
      phoneNumber: contact.phoneNumber || '',
      description: contact.description || '',
      availability: contact.availability || 'Unknown',
      location: contact.location || '',
      source: contact.source || '',
      lastVerifiedAt: contact.lastVerifiedAt
        ? new Date(contact.lastVerifiedAt).toISOString().slice(0, 10)
        : ''
    });

    setEditingId(contact._id);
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
        lastVerifiedAt: form.lastVerifiedAt || undefined
      };

      if (editingId) {
        await API.put(
          `/emergency-contacts/${editingId}`,
          payload,
          authConfig
        );

        setSuccess('Emergency contact updated successfully.');
      } else {
        await API.post(
          '/emergency-contacts',
          payload,
          authConfig
        );

        setSuccess('Emergency contact added successfully.');
      }

      resetForm();
      await fetchContacts();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to save emergency contact.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this emergency contact?'
    );

    if (!confirmed) return;

    try {
      setError('');
      setSuccess('');

      await API.delete(
        `/emergency-contacts/${id}`,
        authConfig
      );

      setSuccess('Emergency contact deleted successfully.');
      await fetchContacts();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to delete emergency contact.'
      );
    }
  };

  return (
    <main className="emergency-management">
      <section className="emergency-header">
        <div>
          <p className="emergency-eyebrow">
            STATION360 ADMINISTRATION
          </p>
          <h1>Emergency Contacts Management</h1>
          <p>
            Manage emergency contact information available to passengers.
          </p>
        </div>

        <button
          type="button"
          className="emergency-add-button"
          onClick={() => {
            resetForm();
            setShowForm(true);
            setError('');
            setSuccess('');
          }}
        >
          + Add Contact
        </button>
      </section>

      {error && (
        <p className="emergency-error">{error}</p>
      )}

      {success && (
        <p className="emergency-success">{success}</p>
      )}

      {showForm && (
        <section className="emergency-form-section">
          <div className="emergency-form-heading">
            <h2>
              {editingId ? 'Edit Emergency Contact' : 'Add New Contact'}
            </h2>

            <button
              type="button"
              className="emergency-cancel-button"
              onClick={resetForm}
            >
              Close
            </button>
          </div>

          <form
            className="emergency-form"
            onSubmit={handleSubmit}
          >
            <div className="emergency-form-grid">
              <div className="emergency-field">
                <label htmlFor="name">Contact Name *</label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter contact name"
                  required
                />
              </div>

              <div className="emergency-field">
                <label htmlFor="category">Category *</label>
                <input
                  id="category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  placeholder="e.g. Police, Ambulance, Railway"
                  required
                />
              </div>

              <div className="emergency-field">
                <label htmlFor="phoneNumber">Phone Number *</label>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  value={form.phoneNumber}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  required
                />
              </div>

              <div className="emergency-field">
                <label htmlFor="availability">Availability</label>
                <select
                  id="availability"
                  name="availability"
                  value={form.availability}
                  onChange={handleChange}
                >
                  <option value="24/7">24/7</option>
                  <option value="Working Hours">Working Hours</option>
                  <option value="Limited Hours">Limited Hours</option>
                  <option value="Unknown">Unknown</option>
                </select>
              </div>

              <div className="emergency-field emergency-full">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe this emergency contact"
                  rows="3"
                />
              </div>

              <div className="emergency-field emergency-full">
                <label htmlFor="location">Location</label>
                <input
                  id="location"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Enter location"
                />
              </div>

              <div className="emergency-field">
                <label htmlFor="source">Source</label>
                <input
                  id="source"
                  name="source"
                  value={form.source}
                  onChange={handleChange}
                  placeholder="Enter information source"
                />
              </div>

              <div className="emergency-field">
                <label htmlFor="lastVerifiedAt">Last Verified Date</label>
                <input
                  id="lastVerifiedAt"
                  name="lastVerifiedAt"
                  type="date"
                  value={form.lastVerifiedAt}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="emergency-form-actions">
              <button
                type="button"
                className="emergency-cancel-button"
                onClick={resetForm}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="emergency-save-button"
                disabled={saving}
              >
                {saving
                  ? 'Saving...'
                  : editingId
                    ? 'Update Contact'
                    : 'Save Contact'}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="emergency-table-section">
        <div className="emergency-table-heading">
          <div>
            <h2>All Emergency Contacts</h2>
            <p>{contacts.length} contact(s) recorded</p>
          </div>
        </div>

        {loading ? (
          <p className="emergency-message">
            Loading emergency contacts...
          </p>
        ) : contacts.length === 0 ? (
          <div className="emergency-empty">
            <span>🚨</span>
            <h3>No Emergency Contacts Found</h3>
            <p>
              Add an emergency contact to make important information available
              to passengers.
            </p>
          </div>
        ) : (
          <div className="emergency-table-wrapper">
            <table className="emergency-table">
              <thead>
                <tr>
                  <th>Contact</th>
                  <th>Category</th>
                  <th>Phone Number</th>
                  <th>Availability</th>
                  <th>Location</th>
                  <th>Last Verified</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {contacts.map((contact) => (
                  <tr key={contact._id}>
                    <td>
                      <strong>{contact.name}</strong>
                      <p className="emergency-table-description">
                        {contact.description}
                      </p>
                    </td>

                    <td>{contact.category}</td>
                    <td>{contact.phoneNumber}</td>
                    <td>{contact.availability || 'Unknown'}</td>
                    <td>{contact.location || '—'}</td>
                    <td>{formatDate(contact.lastVerifiedAt)}</td>

                    <td>
                      <div className="emergency-actions">
                        <button
                          type="button"
                          className="emergency-edit-button"
                          onClick={() => handleEdit(contact)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="emergency-delete-button"
                          onClick={() => handleDelete(contact._id)}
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

export default EmergencyContactsManagement;
