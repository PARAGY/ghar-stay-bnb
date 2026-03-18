import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import PropertyDetails from './pages/PropertyDetails';
import MyBookings from './pages/MyBookings';
import HostDashboard from './pages/HostDashboard';
import Wishlist from './pages/Wishlist';
import AdminPanel from './pages/AdminPanel';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="pt-24 pb-12 flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/properties/:id" element={<PropertyDetails />} />
            <Route path="/bookings" element={<MyBookings />} />
            <Route path="/dashboard" element={<HostDashboard />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
