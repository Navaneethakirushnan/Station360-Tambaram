import './TrainDetails.css';
import { useParams, Link } from 'react-router-dom';
import train from '../data/train';

function TrainDetails() {
  const { id } = useParams();

  // Find the selected train
  const selectedTrain = train.find(
    (item) => item.id === Number(id)
  );

  // If train is not found
  if (!selectedTrain) {
    return (
      <section>
        <h2>Train Not Found</h2>
        <Link to="/trains">Back to Train Information</Link>
      </section>
    );
  }

  return (
    <section className="train-details">

      <Link to="/trains">
        ← Back to Train Information
      </Link>

      <div className="train-details-header">
        <h1>{selectedTrain.trainName}</h1>
        <p>Train Number: {selectedTrain.trainNumber}</p>
      </div>

      <div className="train-details-route">
        <div>
          <small>FROM</small>
          <h2>{selectedTrain.source}</h2>
          <p>{selectedTrain.departure}</p>
        </div>

        <div>→</div>

        <div>
          <small>TO</small>
          <h2>{selectedTrain.destination}</h2>
          <p>{selectedTrain.arrival}</p>
        </div>
      </div>

      <div className="train-details-info">
        <h3>Journey Information</h3>

        <p>
          <strong>Platform:</strong> {selectedTrain.platform}
        </p>

        <p>
          <strong>Journey Duration:</strong>{' '}
          {selectedTrain.journeyDuration}
        </p>

        <p>
          <strong>Running Days:</strong>{' '}
          {selectedTrain.runningDays.join(', ')}
        </p>
      </div>

      <div className="train-details-timeline">
        <h3>Train Route</h3>

        <div className="route-stop">
          <span className="route-dot start-dot"></span>
          <div>
            <h4>{selectedTrain.source}</h4>
            <p>Starting Station · {selectedTrain.departure}</p>
          </div>
        </div>

        {selectedTrain.intermediateStations.map((station, index) => (
          <div className="route-stop" key={index}>
            <span className="route-dot"></span>
            <div>
              <h4>{station}</h4>
            </div>
          </div>
        ))}

        <div className="route-stop">
          <span className="route-dot end-dot"></span>
          <div>
            <h4>{selectedTrain.destination}</h4>
            <p>Destination · {selectedTrain.arrival}</p>
          </div>
        </div>

      </div>

    </section>
  );
}

export default TrainDetails;