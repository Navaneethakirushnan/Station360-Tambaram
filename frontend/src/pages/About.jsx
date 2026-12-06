
import './About.css';

function About() {
  const objectives = [
    {
      number: '01',
      title: 'Centralised Information',
      description:
        'Bring important station information together in one organised platform.'
    },
    {
      number: '02',
      title: 'Passenger Convenience',
      description:
        'Make it easier for passengers to explore train information, facilities and connectivity.'
    },
    {
      number: '03',
      title: 'Better Accessibility',
      description:
        'Present useful station information through a clear and accessible interface.'
    },
    {
      number: '04',
      title: 'Connected Experience',
      description:
        'Create a unified digital experience for passengers travelling through Tambaram.'
    }
  ];

  const technologies = [
    'React.js',
    'JavaScript',
    'HTML5',
    'CSS3',
    'Node.js',
    'Express.js',
    'MongoDB',
    'REST APIs'
  ];

  return (
    <section className="about-page">

      <div className="about-hero">
        <span className="about-section-label">ABOUT THE PROJECT</span>

        <h1>Station360 – Tambaram</h1>

        <p className="about-hero-description">
          A centralised digital passenger information platform
          designed to make railway station information easier
          to access, understand and explore.
        </p>

        <span className="about-project-type">
          Independent Full-Stack Web Application
        </span>
      </div>

      <div className="about-content-section">
        <div className="about-content">
          <span className="about-small-label">OUR PURPOSE</span>
          <h2>Bringing Station Information Together</h2>

          <p>
            Station360 – Tambaram is an independent web application
            conceptualised to provide passengers with a convenient
            place to explore information related to Tambaram Railway
            Station.
          </p>

          <p>
            The platform brings together train information, platform
            details, passenger facilities, routes, announcements,
            nearby services and emergency assistance in a single
            interface.
          </p>

          <p>
            The project aims to simplify access to useful railway
            station information through a responsive and organised
            digital experience.
          </p>
        </div>

        <div className="about-highlight-card">
          <div className="about-highlight-icon">🚉</div>
          <h3>One Station. One Platform.</h3>
          <p>
            Bringing essential passenger information into
            one connected digital experience.
          </p>
        </div>
      </div>

      <div className="about-vision-section">
        <div className="about-vision-card">
          <span className="about-small-label">OUR VISION</span>
          <h2>A More Connected Passenger Experience</h2>
          <p>
            To create a useful and accessible digital information
            platform that helps passengers navigate station-related
            information with greater convenience.
          </p>
        </div>

        <div className="about-vision-card">
          <span className="about-small-label">OUR MISSION</span>
          <h2>Simplifying Railway Information</h2>
          <p>
            To organise different categories of passenger information
            into a single, responsive and easy-to-use web application.
          </p>
        </div>
      </div>

      <div className="about-objectives-section">
        <div className="about-section-heading">
          <span className="about-small-label">PROJECT GOALS</span>
          <h2>What We Aim to Achieve</h2>
          <p>
            Key objectives guiding the development of Station360.
          </p>
        </div>

        <div className="about-objectives-grid">
          {objectives.map((objective) => (
            <article className="about-objective-card" key={objective.number}>
              <span>{objective.number}</span>
              <h3>{objective.title}</h3>
              <p>{objective.description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="about-technology-section">
        <div className="about-section-heading">
          <span className="about-small-label">TECHNOLOGY STACK</span>
          <h2>Built With Modern Technologies</h2>
          <p>
            Technologies planned and used in the development
            of the Station360 application.
          </p>
        </div>

        <div className="about-technology-grid">
          {technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </div>

      <div className="about-independence-note">
        <h3>Independent Project</h3>
        <p>
          Station360 – Tambaram is an independent project and is
          not an official application of Indian Railways or any
          railway authority. Information displayed on the platform
          should be verified through official sources before travel.
        </p>
      </div>

    </section>
  );
}

export default About;
