
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureCards from './components/FeatureCards';

import Trains from './pages/Trains';
import TrainDetails from './pages/TrainDetails';
import Platforms from './pages/Platforms';
import Facilities from './pages/Facilities';
import RoutesPage from './pages/Routes';
import Announcements from './pages/Announcements';
import NearbyServices from './pages/NearbyServices';
import Emergency from './pages/Emergency';
import About from './pages/About';

function Home() {
  return (
    <>
      <Hero />
      <FeatureCards />
      <Trains />
    </>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/trains" element={<Trains />} />
        <Route path="/trains/:id" element={<TrainDetails />} />

        <Route path="/platforms" element={<Platforms />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/routes" element={<RoutesPage />} />
        <Route path="/announcements" element={<Announcements />} />
        <Route path="/nearby-services" element={<NearbyServices />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  );
}

export default App;
