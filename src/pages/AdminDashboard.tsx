import  React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { AlertTriangle, CheckCircle, Clock, Filter, Edit } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const { isAdmin } = useAuth();
  const [filter, setFilter] = useState('all');
  
  const mockComplaints = [
    {
      id: 'CB123456',
      category: 'Hostel Issues',
      description: 'Hot water not working in hostel room 204',
      status: 'in_progress',
      createdAt: '2025-01-15',
      submittedBy: 'student@campus.edu'
    },
    {
      id: 'CB789012',
      category: 'Library Services',
      description: 'WiFi connection issues in library',
      status: 'resolved',
      createdAt: '2025-01-10',
      submittedBy: 'anonymous'
    },
    {
      id: 'CB345678',
      category: 'Canteen Feedback',
      description: 'Food quality concerns in main cafeteria',
      status: 'pending',
      createdAt: '2025-01-14',
      submittedBy: 'student2@campus.edu'
    }
  ];

  if (!isAdmin) {
    return (
      <div id="admin" className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-800 dark:to-gray-900 flex items-center justify-center py-16">
        <div className="card-3d p-12 rounded-2xl text-center">
          <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-6" />
          <h3 className="text-2xl font-bold mb-4">Access Denied</h3>
          <p className="text-gray-600 dark:text-gray-300">This page is only accessible to administrators</p>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300';
      case 'in_progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300';
      case 'resolved': return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'in_progress': return <Edit className="w-4 h-4" />;
      case 'resolved': return <CheckCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const filteredComplaints = filter === 'all' 
    ? mockComplaints 
    : mockComplaints.filter(c => c.status === filter);

  return (
    <div id="admin" className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-800 dark:to-gray-900 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="text-5xl mb-6 floating-animation inline-block">⚙️</div>
          <h2 className="text-5xl font-bold mb-6 gradient-text">Admin Dashboard</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Manage and track all campus complaints efficiently
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="card-3d p-8 rounded-2xl text-center">
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">24</div>
            <p className="text-gray-600 dark:text-gray-300">Total Complaints</p>
          </div>
          <div className="card-3d p-8 rounded-2xl text-center">
            <div className="text-4xl font-bold text-yellow-600 dark:text-yellow-400 mb-2">5</div>
            <p className="text-gray-600 dark:text-gray-300">Pending</p>
          </div>
          <div className="card-3d p-8 rounded-2xl text-center">
            <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">8</div>
            <p className="text-gray-600 dark:text-gray-300">In Progress</p>
          </div>
          <div className="card-3d p-8 rounded-2xl text-center">
            <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">11</div>
            <p className="text-gray-600 dark:text-gray-300">Resolved</p>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="card-3d p-6 rounded-2xl mb-8">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <span className="font-semibold">Filter by Status:</span>
            </div>
            <div className="flex gap-2">
              {['all', 'pending', 'in_progress', 'resolved'].map(status => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-4 py-2 rounded-lg font-medium capitalize transition-all duration-300 ${
                    filter === status
                      ? 'btn-3d text-white'
                      : 'glass-card hover:scale-105'
                  }`}
                >
                  {status.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Complaints Table */}
        <div className="card-3d rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-800">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Ticket ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Category</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Description</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Date</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {filteredComplaints.map(complaint => (
                  <tr key={complaint.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="font-mono text-sm text-blue-600 dark:text-blue-400">
                        {complaint.id}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium">{complaint.category}</span>
                    </td>
                    <td className="px-6 py-4 max-w-xs">
                      <span className="text-sm text-gray-900 dark:text-gray-100 truncate block">
                        {complaint.description}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(complaint.status)}`}>
                        {getStatusIcon(complaint.status)}
                        <span className="capitalize">{complaint.status.replace('_', ' ')}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {complaint.createdAt}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <select
                        defaultValue={complaint.status}
                        className="text-sm border border-gray-300 dark:border-gray-600 rounded-lg px-2 py-1 bg-white dark:bg-gray-700 focus:ring-2 focus:ring-blue-500"
                        onChange={(e) => {
                          // Handle status update
                          console.log('Status updated to:', e.target.value);
                        }}
                      >
                        <option value="pending">Pending</option>
                        <option value="in_progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredComplaints.length === 0 && (
          <div className="card-3d p-12 rounded-2xl text-center">
            <AlertTriangle className="w-16 h-16 text-gray-400 mx-auto mb-6" />
            <h3 className="text-xl font-semibold mb-2">No Complaints Found</h3>
            <p className="text-gray-500 dark:text-gray-400">
              No complaints match the selected filter criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
 