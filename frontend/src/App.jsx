import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureCards from './components/FeatureCards';

import Trains from './pages/Trains';
import TrainDetails from './pages/TrainDetails';

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <FeatureCards />
              <Trains />
            </>
          }
        />

        <Route path="/trains" element={<Trains />} />

        <Route path="/trains/:id" element={<TrainDetails />} />
      </Routes>
    </>
  );
}

export default App;