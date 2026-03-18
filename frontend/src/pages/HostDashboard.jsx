import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Plus, Home, DollarSign, Users, LayoutDashboard, Trash2, Edit } from 'lucide-react';

const HostDashboard = () => {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    address: '',
    pricePerNight: '',
    guests: 1,
    bedrooms: 1,
    bathrooms: 1,
    type: 'Entire home',
    amenities: [],
  });
  const [images, setImages] = useState([]);

  useEffect(() => {
    const fetchMyProperties = async () => {
      try {
        const { data } = await axios.get('/api/properties');
        // Filter properties by host
        const myProps = data.data.filter(p => p.hostId === user._id || p.hostId?._id === user._id);
        setProperties(myProps);
      } catch (error) {
        console.error('Error fetching properties:', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchMyProperties();
  }, [user]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAmenityToggle = (amenity) => {
    const current = formData.amenities;
    if (current.includes(amenity)) {
      setFormData({ ...formData, amenities: current.filter(a => a !== amenity) });
    } else {
      setFormData({ ...formData, amenities: [...current, amenity] });
    }
  };

  const handleImageChange = (e) => {
    setImages(e.target.files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(formData).forEach(key => {
      if (key === 'amenities') {
        data.append(key, JSON.stringify(formData[key]));
      } else {
        data.append(key, formData[key]);
      }
    });

    for (let i = 0; i < images.length; i++) {
      data.append('images', images[i]);
    }

    try {
      const response = await axios.post('/api/properties', data, {
        headers: { 
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${user.token}` 
        }
      });
      setProperties([...properties, response.data]);
      setShowForm(false);
      setFormData({
        title: '', description: '', location: '', address: '', price: '',
        guests: 1, bedrooms: 1, bathrooms: 1, type: 'Entire home', amenities: []
      });
      setImages([]);
    } catch (error) {
      alert('Failed to add property');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      try {
        await axios.delete(`/api/properties/${id}`, {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setProperties(properties.filter(p => p._id !== id));
      } catch (error) {
        alert('Failed to delete property');
      }
    }
  };

  if (loading) return <div className="max-w-7xl mx-auto p-8 italic">Loading dashboard...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Host Dashboard</h1>
          <p className="text-gray-500">Manage your listings and track your earnings.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-dark text-white font-bold py-3 px-6 rounded-xl hover:bg-opacity-90 transition"
        >
          {showForm ? 'Cancel' : <><Plus size={20} /> Add New Listing</>}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-12 p-8 bg-gray-50 border border-gray-200 rounded-3xl shadow-sm">
          <h2 className="text-2xl font-bold mb-6 italic underline">Property Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <input name="title" placeholder="Property Title" onChange={handleInputChange} className="w-full p-4 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-primary" required />
              <textarea name="description" placeholder="Description" rows="4" onChange={handleInputChange} className="w-full p-4 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-primary" required />
              <input name="location" placeholder="Location (City, Country)" onChange={handleInputChange} className="w-full p-4 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-primary" required />
              <input name="address" placeholder="Full Address" onChange={handleInputChange} className="w-full p-4 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-primary" required />
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <span className="absolute left-4 top-4 font-bold text-gray-400">₹</span>
                  <input name="pricePerNight" type="number" placeholder="Price / night" onChange={handleInputChange} className="w-full p-4 pl-8 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-primary" required />
                </div>
                <select name="type" onChange={handleInputChange} className="w-full p-4 border border-gray-300 rounded-xl outline-none">
                  <option>Entire home</option>
                  <option>Heritage Haveli</option>
                  <option>Luxury Houseboat</option>
                  <option>Private room</option>
                </select>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <input name="guests" type="number" placeholder="Guests" onChange={handleInputChange} className="p-4 border border-gray-300 rounded-xl outline-none" required />
                <input name="bedrooms" type="number" placeholder="Beds" onChange={handleInputChange} className="p-4 border border-gray-300 rounded-xl outline-none" required />
                <input name="bathrooms" type="number" placeholder="Baths" onChange={handleInputChange} className="p-4 border border-gray-300 rounded-xl outline-none" required />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Images (Select multiple)</label>
                <input type="file" multiple onChange={handleImageChange} className="w-full p-2 border border-dashed border-gray-400 rounded-xl cursor-pointer" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Amenities</label>
                <div className="flex flex-wrap gap-2">
                  {['WiFi', 'Kitchen', 'Air Conditioning', 'Parking', 'TV', 'Washing Machine', 'Pool', 'Gym'].map(a => (
                    <button
                      type="button"
                      key={a}
                      onClick={() => handleAmenityToggle(a)}
                      className={`px-3 py-1 rounded-full border text-xs font-semibold ${formData.amenities.includes(a) ? 'bg-primary text-white border-primary' : 'bg-white border-gray-300 text-gray-700'}`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <button type="submit" className="w-full mt-8 bg-primary text-white font-bold py-4 rounded-2xl hover:bg-opacity-90 transform transition active:scale-[0.98]">
            Create Listing
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 gap-6">
        {properties.map(p => (
          <div key={p._id} className="flex flex-col md:flex-row gap-6 p-6 border border-gray-200 rounded-3xl hover:shadow-lg transition">
            <div className="w-full md:w-64 h-40 overflow-hidden rounded-2xl">
              <img src={p.images[0]} alt="p" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2">{p.title}</h3>
              <p className="text-gray-500 mb-4 line-clamp-2">{p.description}</p>
              <div className="flex flex-wrap gap-4 text-sm font-semibold text-gray-700">
                <span className="flex items-center gap-1 font-bold">₹{p.pricePerNight?.toLocaleString('en-IN')}/night</span>
                <span className="flex items-center gap-1"><Users size={16} /> {p.maxGuests} Guests</span>
                <span className="flex items-center gap-1"><Home size={16} /> {p.type}</span>
              </div>
            </div>
            <div className="flex flex-row md:flex-col justify-center gap-2">
              <button className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition"><Edit size={20} /></button>
              <button onClick={() => handleDelete(p._id)} className="p-3 bg-red-100 text-red-600 rounded-full hover:bg-red-200 transition"><Trash2 size={20} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HostDashboard;
