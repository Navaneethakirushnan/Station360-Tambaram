import './Trains.css';

function Trains() {
  return (
    <section className="trains">

      {/* Section Heading */}
      <div className="trains-heading">
        <h2>Train Information</h2>

        <p>
          Find train details, schedules and destinations
          from Tambaram Railway Station.
        </p>
      </div>

      {/* Train Search */}
      <div className="train-search">

        <input
          type="text"
          placeholder="Enter train name or train number..."
        />

        <button type="button">
          Search Trains
        </button>

      </div>

    </section>
  );
}

export default Trains;