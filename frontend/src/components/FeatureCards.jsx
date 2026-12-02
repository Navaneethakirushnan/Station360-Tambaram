
import './FeatureCards.css';

function FeatureCards() {

  const features = [
    {
      id: 1,
      title: 'Train Information',
      description: 'Explore train schedules and service information.',
      icon: '🚆'
    },
    {
      id: 2,
      title: 'Platform Information',
      description: 'Find platform details and station information.',
      icon: '🚉'
    },
    {
      id: 3,
      title: 'Station Facilities',
      description: 'Discover facilities and passenger amenities.',
      icon: '🏢'
    },
    {
      id: 4,
      title: 'Routes & Connectivity',
      description: 'Explore railway routes and connectivity.',
      icon: '🗺️'
    },
    {
      id: 5,
      title: 'Announcements',
      description: 'Stay informed about important updates.',
      icon: '📢'
    },
    {
      id: 6,
      title: 'Passenger Assistance',
      description: 'Find passenger help and safety information.',
      icon: '🛟'
    }
  ];

  return (
    <section className="features" id="facilities">

      <div className="features-heading">
        <h2>Explore Station360</h2>
        <p>
          Everything you need to know about
          Tambaram Railway Station.
        </p>
      </div>

      <div className="features-grid">

        {features.map((feature) => (
          <div className="feature-card" key={feature.id}>

            <div className="feature-icon">
              {feature.icon}
            </div>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default FeatureCards;
