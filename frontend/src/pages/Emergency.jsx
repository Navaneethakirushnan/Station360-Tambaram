
import { useEffect, useState } from 'react';
import API from '../services/api';
import { assistanceGuides } from '../data/emergency';
import './Emergency.css';

function Emergency() {
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEmergencyContacts = async () => {
      try {
        const response = await API.get('/emergency-contacts');

        setEmergencyContacts(response.data.data || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load emergency contacts. Please try again later.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEmergencyContacts();
  }, []);

  return (
    <section className="emergency-page">

      <div className="emergency-heading">
        <span className="emergency-section-label">
          PASSENGER SAFETY
        </span>

        <h1>Emergency & Passenger Assistance</h1>

        <p>
          Important contact information and guidance to help
          passengers access assistance when needed.
        </p>
      </div>

      <div className="emergency-notice">
        <div className="emergency-notice-icon">!</div>

        <div>
          <h2>In an Emergency</h2>
          <p>
            For immediate danger or urgent assistance in India,
            call 112. Inform railway staff at the station as well.
          </p>
        </div>
      </div>

      <div className="emergency-section-heading">
        <h2>Important Emergency Contacts</h2>
        <p>Keep these contact details accessible during your journey.</p>
      </div>

      {loading ? (
        <p>Loading emergency contacts...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : emergencyContacts.length === 0 ? (
        <p>No emergency contacts have been added yet.</p>
      ) : (
        <div className="emergency-contacts-grid">
          {emergencyContacts.map((contact) => (
            <article className="emergency-contact-card" key={contact._id}>
              <span className="emergency-contact-category">
                {contact.category}
              </span>

              <h3>{contact.name}</h3>

              <div className="emergency-contact-number">
                {contact.phoneNumber}
              </div>

              <p>{contact.description}</p>

              <span className="emergency-availability">
                {contact.availability}
              </span>

              {contact.location && (
                <p>Location: {contact.location}</p>
              )}
            </article>
          ))}
        </div>
      )}

      <div className="emergency-section-heading assistance-heading">
        <h2>Passenger Assistance Guide</h2>
        <p>
          Useful steps for common passenger situations at the station.
        </p>
      </div>

      <div className="assistance-grid">
        {assistanceGuides.map((guide, index) => (
          <article className="assistance-card" key={guide.id}>
            <div className="assistance-number">
              {String(index + 1).padStart(2, '0')}
            </div>

            <div>
              <h3>{guide.title}</h3>
              <p>{guide.description}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="emergency-footer-note">
        <h3>Travel Safely</h3>
        <p>
          Always follow official railway instructions and announcements.
          Contact authorised railway personnel for station-specific
          assistance.
        </p>
      </div>

    </section>
  );
}

export default Emergency;
