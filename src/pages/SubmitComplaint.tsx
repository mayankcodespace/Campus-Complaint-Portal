import  React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { translations } from '../utils/translations';
import { Send, Upload, AlertCircle, CheckCircle } from 'lucide-react';

const SubmitComplaint: React.FC = () => {
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { user } = useAuth();
  const { language } = useTheme();
  const t = translations[language];

  const categories = [
    { value: 'hostel', label: 'Hostel Issues' },
    { value: 'lab', label: 'Laboratory Problems' },
    { value: 'library', label: 'Library Services' },
    { value: 'canteen', label: 'Canteen Feedback' },
    { value: 'academics', label: 'Academic Support' },
    { value: 'others', label: 'Others' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!category || !description.trim()) return;

    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newTicketId = `CB${Date.now().toString().slice(-6)}`;
    setTicketId(newTicketId);
    setIsSubmitted(true);
    setIsLoading(false);
  };

  const handleReset = () => {
    setCategory('');
    setDescription('');
    setIsAnonymous(false);
    setIsSubmitted(false);
    setTicketId('');
  };

  if (!user) {
    return (
      <div id="submit" className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-800 dark:to-gray-900 flex items-center justify-center py-16">
        <div className="card-3d p-12 rounded-2xl text-center max-w-md">
          <AlertCircle className="w-16 h-16 text-yellow-500 mx-auto mb-6" />
          <h3 className="text-2xl font-bold mb-4">Authentication Required</h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6">Please log in to submit a complaint</p>
          <button
            onClick={() => window.location.hash = 'home'}
            className="btn-3d text-white px-6 py-3 rounded-xl"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div id="submit" className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-800 dark:to-gray-900 flex items-center justify-center py-16">
        <div className="card-3d p-12 rounded-2xl text-center max-w-lg">
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6 pulse-glow" />
          <h3 className="text-3xl font-bold mb-6 gradient-text">Complaint Submitted!</h3>
          <div className="glass-card p-6 rounded-xl mb-6">
            <p className="text-lg font-medium mb-2">Your Ticket ID:</p>
            <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{ticketId}</p>
          </div>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Your complaint has been submitted successfully. You can track its status using the ticket ID above.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => window.location.hash = 'track'}
              className="btn-3d text-white px-6 py-3 rounded-xl flex items-center justify-center space-x-2"
            >
              <span>Track Status</span>
            </button>
            <button
              onClick={handleReset}
              className="glass-card px-6 py-3 rounded-xl hover:scale-105 transition-all duration-300"
            >
              Submit Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="submit" className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-800 dark:to-gray-900 py-16">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="text-5xl mb-6 floating-animation inline-block">📝</div>
          <h2 className="text-5xl font-bold mb-6 gradient-text">{t.submitComplaint}</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Tell us about your issue and we'll help resolve it quickly
          </p>
        </div>

        <form onSubmit={handleSubmit} className="card-3d p-10 rounded-2xl">
          <div className="space-y-8">
            <div>
              <label className="block text-lg font-semibold mb-4">{t.category} *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-4 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300"
                required
              >
                <option value="">Select a category</option>
                {categories.map(cat => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-lg font-semibold mb-4">{t.description} *</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={6}
                className="w-full p-4 border-2 border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 resize-none"
                placeholder="Please describe your issue in detail..."
                required
              />
            </div>

            <div className="glass-card p-6 rounded-xl">
              <label className="flex items-center space-x-4 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-4 focus:ring-blue-500/20"
                />
                <span className="text-lg font-medium">{t.anonymous}</span>
              </label>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 ml-9">
                Your identity will be kept confidential
              </p>
            </div>

            <button
              type="submit"
              disabled={isLoading || !category || !description.trim()}
              className="w-full btn-3d text-white py-4 rounded-xl text-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
              ) : (
                <>
                  <Send className="w-6 h-6" />
                  <span>{t.submit} Complaint</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubmitComplaint;
 