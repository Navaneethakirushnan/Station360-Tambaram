import BookingManagement from './pages/admin/BookingManagement';
import { Routes, Route } from 'react-router-dom';
import PlatformManagement from './pages/admin/PlatformManagement';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureCards from './components/FeatureCards';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import FacilitiesManagement from './pages/admin/FacilitiesManagement';
import Trains from './pages/Trains';
import TrainDetails from './pages/TrainDetails';
import Platforms from './pages/Platforms';
import Facilities from './pages/Facilities';
import RoutesPage from './pages/Routes';
import Announcements from './pages/Announcements';
import NearbyServices from './pages/NearbyServices';
import Emergency from './pages/Emergency';
import About from './pages/About';
import AnnouncementsManagement from './pages/admin/AnnouncementsManagement';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import NearbyServicesManagement from './pages/admin/NearbyServicesManagement';
import MyBookings from './pages/MyBookings';
import BookTicket from './pages/BookTicket';
import TicketDetails from './pages/TicketDetails';
import EmergencyContactsManagement from './pages/admin/EmergencyContactsManagement';
import AdminDashboard from './pages/AdminDashboard';
import TrainManagement from './pages/admin/TrainManagement';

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

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<Profile />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/book/:trainId" element={<BookTicket />} />
          <Route path="/my-bookings/:id" element={<TicketDetails />} />
        </Route>

        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/trains" element={<TrainManagement />} />
          <Route path="/admin/platforms" element={<PlatformManagement />} />
          <Route path="/admin/facilities" element={<FacilitiesManagement />} />
          <Route path="/admin/announcements" element={<AnnouncementsManagement />} />
          <Route path="/admin/nearby-services" element={<NearbyServicesManagement />} />
          <Route
  path="/admin/emergency-contacts"
  element={<EmergencyContactsManagement />}
/>
<Route
  path="/admin/bookings"
  element={<BookingManagement />}
/>
        </Route>
      </Routes>
    </>
  );
}

export default App;
