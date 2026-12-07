
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../services/api';
import './TrainDetails.css';

function TrainDetails() {
  const { id } = useParams();

  const [selectedTrain, setSelectedTrain] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch selected train from MongoDB
  useEffect(() => {
    const fetchTrain = async () => {
      try {
        const response = await API.get(`/trains/${id}`);
        setSelectedTrain(response.data.data);
      } catch (err) {
        setError('Train information could not be found.');
      } finally {
        setLoading(false);
      }
    };

    fetchTrain();
  }, [id]);

  if (loading) {
    return <section className="train-details">
      <p>Loading train details...</p>
    </section>;
  }

  if (error || !selectedTrain) {
    return (
      <section className="train-details">
        <h2>Train Not Found</h2>
        <p>{error}</p>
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

        {(selectedTrain.intermediateStations || []).map((station, index) => (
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
