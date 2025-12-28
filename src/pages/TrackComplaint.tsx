import  React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { translations } from '../utils/translations';
import { Search, Clock, CheckCircle, AlertTriangle, User } from 'lucide-react';

const TrackComplaint: React.FC = () => {
  const [ticketId, setTicketId] = useState('');
  const [complaint, setComplaint] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [notFound, setNotFound] = useState(false);
  
  const { language } = useTheme();
  const t = translations[language];

  // Mock complaint data
  const mockComplaints: Record<string, any> = {
    'CB123456': {
      id: 'CB123456',
      category: 'Hostel Issues',
      description: 'Hot water not working in hostel room 204',
      status: 'in_progress',
      createdAt: '2025-01-15',
      updatedAt: '2025-01-16',
      timeline: [
        { status: 'pending', date: '2025-01-15', message: 'Complaint submitted' },
        { status: 'in_progress', date: '2025-01-16', message: 'Assigned to maintenance team' }
      ]
    },
    'CB789012': {
      id: 'CB789012',
      category: 'Library Services',
      description: 'WiFi connection issues in library',
      status: 'resolved',
      createdAt: '2025-01-10',
      updatedAt: '2025-01-12',
      timeline: [
        { status: 'pending', date: '2025-01-10', message: 'Complaint submitted' },
        { status: 'in_progress', date: '2025-01-11', message: 'IT team investigating' },
        { status: 'resolved', date: '2025-01-12', message: 'WiFi issue fixed' }
      ]
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketId.trim()) return;

    setIsLoading(true);
    setNotFound(false);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const foundComplaint = mockComplaints[ticketId.toUpperCase()];
    if (foundComplaint) {
      setComplaint(foundComplaint);
    } else {
      setNotFound(true);
      setComplaint(null);
    }
    
    setIsLoading(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20';
      case 'in_progress': return 'text-blue-600 bg-blue-100 dark:bg-blue-900/20';
      case 'resolved': return 'text-green-600 bg-green-100 dark:bg-green-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-5 h-5" />;
      case 'in_progress': return <AlertTriangle className="w-5 h-5" />;
      case 'resolved': return <CheckCircle className="w-5 h-5" />;
      default: return <Clock className="w-5 h-5" />;
    }
  };

  return (
    <div id="track" className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-800 dark:to-gray-900 py-16">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="text-5xl mb-6 floating-animation inline-block">🔍</div>
          <h2 className="text-5xl font-bold mb-6 gradient-text">{t.trackComplaint}</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Enter your ticket ID to check the status of your complaint
          </p>
        </div>

        <div className="card-3d p-10 rounded-2xl mb-8">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                value={ticketId}
                onChange={(e) => setTicketId(e.target.value)}
                placeholder="Enter Ticket ID (e.g., CB123456)"
                className="w-full p-4 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-lg"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="btn-3d text-white px-8 py-4 rounded-xl flex items-center justify-center space-x-3 text-lg font-semibold min-w-[140px]"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
              ) : (
                <>
                  <Search className="w-6 h-6" />
                  <span>Search</span>
                </>
              )}
            </button>
          </form>
        </div>

        {notFound && (
          <div className="card-3d p-10 rounded-2xl text-center">
            <AlertTriangle className="w-16 h-16 text-yellow-500 mx-auto mb-6" />
            <h3 className="text-2xl font-bold mb-4">Ticket Not Found</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Please check your ticket ID and try again. Demo IDs: CB123456, CB789012
            </p>
          </div>
        )}

        {complaint && (
          <div className="space-y-8">
            <div className="card-3d p-10 rounded-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8">
                <div>
                  <h3 className="text-3xl font-bold mb-2">Ticket #{complaint.id}</h3>
                  <p className="text-xl text-gray-600 dark:text-gray-300">{complaint.category}</p>
                </div>
                <div className={`px-6 py-3 rounded-xl flex items-center space-x-2 ${getStatusColor(complaint.status)} font-semibold text-lg`}>
                  {getStatusIcon(complaint.status)}
                  <span className="capitalize">{complaint.status.replace('_', ' ')}</span>
                </div>
              </div>

              <div className="glass-card p-6 rounded-xl mb-8">
                <h4 className="font-semibold mb-3 text-lg">Description</h4>
                <p className="text-gray-600 dark:text-gray-300">{complaint.description}</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                <div className="glass-card p-6 rounded-xl">
                  <h4 className="font-semibold mb-2">Created</h4>
                  <p className="text-gray-600 dark:text-gray-300">{complaint.createdAt}</p>
                </div>
                <div className="glass-card p-6 rounded-xl">
                  <h4 className="font-semibold mb-2">Last Updated</h4>
                  <p className="text-gray-600 dark:text-gray-300">{complaint.updatedAt}</p>
                </div>
              </div>
            </div>

            <div className="card-3d p-10 rounded-2xl">
              <h4 className="text-2xl font-bold mb-8">Timeline</h4>
              <div className="space-y-6">
                {complaint.timeline.map((event: any, index: number) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className={`p-3 rounded-full ${getStatusColor(event.status)}`}>
                      {getStatusIcon(event.status)}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <h5 className="font-semibold text-lg capitalize">
                          {event.status.replace('_', ' ')}
                        </h5>
                        <span className="text-gray-500 dark:text-gray-400 text-sm">
                          {event.date}
                        </span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 mt-2">
                        {event.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="card-3d p-8 rounded-2xl mt-8 text-center">
          <h4 className="text-xl font-bold mb-4">Need Help?</h4>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            If you have questions about your complaint status, contact our support team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:support@campusbuddy.edu"
              className="btn-3d text-white px-6 py-3 rounded-xl flex items-center justify-center space-x-2"
            >
              <span>Email Support</span>
            </a>
            <a
              href="tel:+15551234567"
              className="glass-card px-6 py-3 rounded-xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <span>Call Support</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackComplaint;
 