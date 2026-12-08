
import { useEffect, useState } from 'react';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './NearbyServicesManagement.css';

const emptyForm = {
  name: '',
  category: '',
  description: '',
  address: '',
  distanceFromStation: '',
  contactNumber: '',
  operatingHours: '',
  locationUrl: '',
  source: '',
  lastVerifiedAt: ''
};

function formatDate(date) {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-IN');
}

function NearbyServicesManagement() {
  const { token } = useAuth();

  const [services, setServices] = useState([]);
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

  const fetchServices = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await API.get('/nearby-services');

      setServices(
        Array.isArray(response.data.data) ? response.data.data : []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to load nearby services.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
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

  const handleEdit = (service) => {
    setForm({
      name: service.name || '',
      category: service.category || '',
      description: service.description || '',
      address: service.address || '',
      distanceFromStation: service.distanceFromStation || '',
      contactNumber: service.contactNumber || '',
      operatingHours: service.operatingHours || '',
      locationUrl: service.locationUrl || '',
      source: service.source || '',
      lastVerifiedAt: service.lastVerifiedAt
        ? new Date(service.lastVerifiedAt).toISOString().slice(0, 10)
        : ''
    });

    setEditingId(service._id);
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
          `/nearby-services/${editingId}`,
          payload,
          authConfig
        );

        setSuccess('Nearby service updated successfully.');
      } else {
        await API.post(
          '/nearby-services',
          payload,
          authConfig
        );

        setSuccess('Nearby service added successfully.');
      }

      resetForm();
      await fetchServices();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to save nearby service.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this nearby service?'
    );

    if (!confirmed) return;

    try {
      setError('');
      setSuccess('');

      await API.delete(
        `/nearby-services/${id}`,
        authConfig
      );

      setSuccess('Nearby service deleted successfully.');
      await fetchServices();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to delete nearby service.'
      );
    }
  };

  return (
    <main className="nearby-management">

      <section className="nearby-header">
        <div>
          <p className="nearby-eyebrow">
            STATION360 ADMINISTRATION
          </p>
          <h1>Nearby Services Management</h1>
          <p>
            Manage useful services and essential locations around the station.
          </p>
        </div>

        <button
          type="button"
          className="nearby-add-button"
          onClick={() => {
            resetForm();
            setShowForm(true);
            setError('');
            setSuccess('');
          }}
        >
          + Add Service
        </button>
      </section>

      {error && (
        <p className="nearby-error">{error}</p>
      )}

      {success && (
        <p className="nearby-success">{success}</p>
      )}

      {showForm && (
        <section className="nearby-form-section">
          <div className="nearby-form-heading">
            <h2>
              {editingId ? 'Edit Nearby Service' : 'Add New Service'}
            </h2>

            <button
              type="button"
              className="nearby-cancel-button"
              onClick={resetForm}
            >
              Close
            </button>
          </div>

          <form
            className="nearby-form"
            onSubmit={handleSubmit}
          >
            <div className="nearby-form-grid">

              <div className="nearby-field">
                <label htmlFor="name">Service Name *</label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter service name"
                  required
                />
              </div>

              <div className="nearby-field">
                <label htmlFor="category">Category *</label>
                <input
                  id="category"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  placeholder="e.g. Hospital, ATM, Hotel"
                  required
                />
              </div>

              <div className="nearby-field nearby-full">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe the service"
                  rows="3"
                />
              </div>

              <div className="nearby-field nearby-full">
                <label htmlFor="address">Address *</label>
                <textarea
                  id="address"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Enter complete address"
                  rows="2"
                  required
                />
              </div>

              <div className="nearby-field">
                <label htmlFor="distanceFromStation">
                  Distance from Station
                </label>
                <input
                  id="distanceFromStation"
                  name="distanceFromStation"
                  value={form.distanceFromStation}
                  onChange={handleChange}
                  placeholder="e.g. 500 metres"
                />
              </div>

              <div className="nearby-field">
                <label htmlFor="contactNumber">Contact Number</label>
                <input
                  id="contactNumber"
                  name="contactNumber"
                  type="tel"
                  value={form.contactNumber}
                  onChange={handleChange}
                  placeholder="Enter contact number"
                />
              </div>

              <div className="nearby-field">
                <label htmlFor="operatingHours">Operating Hours</label>
                <input
                  id="operatingHours"
                  name="operatingHours"
                  value={form.operatingHours}
                  onChange={handleChange}
                  placeholder="e.g. 9 AM - 9 PM"
                />
              </div>

              <div className="nearby-field">
                <label htmlFor="locationUrl">Location URL</label>
                <input
                  id="locationUrl"
                  name="locationUrl"
                  type="url"
                  value={form.locationUrl}
                  onChange={handleChange}
                  placeholder="https://maps.google.com/..."
                />
              </div>

              <div className="nearby-field">
                <label htmlFor="source">Source</label>
                <input
                  id="source"
                  name="source"
                  value={form.source}
                  onChange={handleChange}
                  placeholder="Enter information source"
                />
              </div>

              <div className="nearby-field">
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

            <div className="nearby-form-actions">
              <button
                type="button"
                className="nearby-cancel-button"
                onClick={resetForm}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="nearby-save-button"
                disabled={saving}
              >
                {saving
                  ? 'Saving...'
                  : editingId
                    ? 'Update Service'
                    : 'Save Service'}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="nearby-table-section">
        <div className="nearby-table-heading">
          <div>
            <h2>All Nearby Services</h2>
            <p>{services.length} service(s) recorded</p>
          </div>
        </div>

        {loading ? (
          <p className="nearby-message">
            Loading nearby services...
          </p>
        ) : services.length === 0 ? (
          <div className="nearby-empty">
            <span>📍</span>
            <h3>No Nearby Services Found</h3>
            <p>
              Add a service to start managing nearby passenger facilities.
            </p>
          </div>
        ) : (
          <div className="nearby-table-wrapper">
            <table className="nearby-table">
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Category</th>
                  <th>Address</th>
                  <th>Distance</th>
                  <th>Contact</th>
                  <th>Operating Hours</th>
                  <th>Last Verified</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {services.map((service) => (
                  <tr key={service._id}>
                    <td>
                      <strong>{service.name}</strong>
                      <p className="nearby-table-description">
                        {service.description}
                      </p>
                    </td>

                    <td>{service.category}</td>
                    <td>{service.address}</td>
                    <td>{service.distanceFromStation || '—'}</td>
                    <td>{service.contactNumber || '—'}</td>
                    <td>{service.operatingHours || '—'}</td>
                    <td>{formatDate(service.lastVerifiedAt)}</td>

                    <td>
                      <div className="nearby-actions">
                        <button
                          type="button"
                          className="nearby-edit-button"
                          onClick={() => handleEdit(service)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="nearby-delete-button"
                          onClick={() => handleDelete(service._id)}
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

export default NearbyServicesManagement;
