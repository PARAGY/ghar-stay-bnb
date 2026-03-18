import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { FiUsers, FiHome, FiDollarSign, FiTrash2, FiCheckCircle } from 'react-icons/fi';

const AdminPanel = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data: analyticsRes } = await axios.get('/api/admin/analytics');
        setStats(analyticsRes.data.stats);
        
        const { data: usersRes } = await axios.get('/api/admin/users');
        setUsers(usersRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleDeleteUser = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await axios.delete(`/api/admin/users/${id}`);
        setUsers(users.filter(u => u._id !== id));
      } catch (err) {
        alert('Failed to delete user');
      }
    }
  };

  if (loading) return <div className="p-10 text-center">Loading Owner Dashboard...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8 font-poppins">GharStay Owner Dashboard</h1>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 italic">
          <FiUsers className="text-3xl text-[var(--primary)] mb-4" />
          <h3 className="text-gray-500 text-sm mb-1 uppercase tracking-wider font-bold">Total Users</h3>
          <p className="text-3xl font-bold">{stats.users}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
          <FiHome className="text-3xl text-[var(--accent)] mb-4" />
          <h3 className="text-gray-500 text-sm mb-1 uppercase tracking-wider font-bold">Listings</h3>
          <p className="text-3xl font-bold">{stats.properties}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
          <FiCheckCircle className="text-3xl text-blue-500 mb-4" />
          <h3 className="text-gray-500 text-sm mb-1 uppercase tracking-wider font-bold">Bookings</h3>
          <p className="text-3xl font-bold">{stats.bookings}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
          <FiDollarSign className="text-3xl text-[var(--secondary)] mb-4" />
          <h3 className="text-gray-500 text-sm mb-1 uppercase tracking-wider font-bold">Total Revenue</h3>
          <p className="text-3xl font-bold">₹{stats.revenue}</p>
        </div>
      </div>

      {/* User Management */}
      <div className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold">User Management</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-xs uppercase font-bold text-gray-500">
              <tr>
                <th className="px-6 py-4">Name</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Joined</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map(u => (
                <tr key={u._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-medium">{u.name}</td>
                  <td className="px-6 py-4 text-gray-500">{u.email}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${u.role === 'admin' || u.role === 'owner' ? 'bg-purple-100 text-purple-700' : u.role === 'host' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 text-sm">{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => handleDeleteUser(u._id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
