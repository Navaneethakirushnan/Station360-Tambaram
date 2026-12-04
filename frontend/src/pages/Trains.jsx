
import './Trains.css';
import train from '../data/train';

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

      {/* Train List */}
      <div className="train-list">

        {train.map((item) => (
          <div className="train-card" key={item.id}>

            {/* Train Header */}
            <div className="train-card-header">
              <h3>{item.trainName}</h3>
              <span>{item.trainNumber}</span>
            </div>

            {/* Route Information */}
            <div className="train-route">

              <div>
                <small>FROM</small>
                <h4>{item.source}</h4>
              </div>

              <div className="route-arrow">
                →
              </div>

              <div>
                <small>TO</small>
                <h4>{item.destination}</h4>
              </div>

            </div>

            {/* Schedule Information */}
            <div className="train-schedule">

              <div>
                <small>DEPARTURE</small>
                <p>{item.departure}</p>
              </div>

              <div>
                <small>ARRIVAL</small>
                <p>{item.arrival}</p>
              </div>

              <div>
                <small>PLATFORM</small>
                <p>{item.platform}</p>
              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Trains;
