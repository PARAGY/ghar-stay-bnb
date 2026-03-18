import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'guest'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRoleChange = (newRole) => {
    setFormData({ ...formData, role: newRole });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match');
    }

    setLoading(true);
    try {
      await register(formData.name, formData.email, formData.password, formData.role, formData.phone);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 p-8 bg-white border border-gray-200 rounded-2xl shadow-xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center font-poppins">Join GharStay</h2>
        <p className="text-gray-500 text-center mb-8">Start your journey across India</p>
        
        {error && <p className="text-red-500 mb-4 text-center bg-red-50 py-2 rounded-lg border border-red-100">{error}</p>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-[var(--primary)] outline-none transition-all"
              placeholder="Enter your name"
              required
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-[var(--primary)] outline-none transition-all"
                placeholder="email@example.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-[var(--primary)] outline-none transition-all"
                placeholder="+91 98765 43210"
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-[var(--primary)] outline-none transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
              <input
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-[var(--primary)] outline-none transition-all"
                required
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Register as:</label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => handleRoleChange('guest')}
                className={`flex-1 py-3 rounded-xl border font-bold transition-all ${formData.role === 'guest' ? 'bg-[var(--primary)] text-white border-[var(--primary)] shadow-md' : 'bg-white text-gray-700 border-gray-300 hover:border-gray-900'}`}
              >
                Guest
              </button>
              <button
                type="button"
                onClick={() => handleRoleChange('host')}
                className={`flex-1 py-3 rounded-xl border font-bold transition-all ${formData.role === 'host' ? 'bg-[var(--primary)] text-white border-[var(--primary)] shadow-md' : 'bg-white text-gray-700 border-gray-300 hover:border-gray-900'}`}
              >
                Host
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[var(--primary)] text-white font-bold py-4 rounded-xl hover:shadow-lg transition transform active:scale-[0.98] mt-4 disabled:opacity-50"
          >
            {loading ? 'Creating Account...' : 'Continue'}
          </button>
        </form>
        
        <div className="mt-8 text-center text-sm text-gray-500">
          Already have an account?{' '}
          <Link to="/login" className="text-[var(--primary)] font-bold hover:underline">Log in</Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
