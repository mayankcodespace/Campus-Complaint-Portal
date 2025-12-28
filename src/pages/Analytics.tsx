import  React from 'react';
import { useAuth } from '../context/AuthContext';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertTriangle, TrendingUp, Users, Clock } from 'lucide-react';

const Analytics: React.FC = () => {
  const { isAdmin } = useAuth();

  const categoryData = [
    { name: 'Hostel Issues', value: 35, color: '#3B82F6' },
    { name: 'Lab Problems', value: 25, color: '#10B981' },
    { name: 'Library Services', value: 20, color: '#F59E0B' },
    { name: 'Canteen Feedback', value: 15, color: '#EF4444' },
    { name: 'Others', value: 5, color: '#8B5CF6' }
  ];

  const resolutionData = [
    { department: 'Maintenance', avgDays: 2.5, complaints: 45 },
    { department: 'IT Support', avgDays: 1.8, complaints: 32 },
    { department: 'Admin', avgDays: 3.2, complaints: 28 },
    { department: 'Security', avgDays: 1.5, complaints: 15 },
    { department: 'Academic', avgDays: 4.1, complaints: 22 }
  ];

  if (!isAdmin) {
    return (
      <div id="analytics" className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-800 dark:to-gray-900 flex items-center justify-center py-16">
        <div className="card-3d p-12 rounded-2xl text-center">
          <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-6" />
          <h3 className="text-2xl font-bold mb-4">Access Denied</h3>
          <p className="text-gray-600 dark:text-gray-300">This page is only accessible to administrators</p>
        </div>
      </div>
    );
  }

  return (
    <div id="analytics" className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-800 dark:to-gray-900 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="text-5xl mb-6 floating-animation inline-block">📊</div>
          <h2 className="text-5xl font-bold mb-6 gradient-text">Analytics Dashboard</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Insights and trends for complaint management
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <div className="card-3d p-8 rounded-2xl text-center group">
            <TrendingUp className="w-12 h-12 text-green-500 mx-auto mb-4 group-hover:scale-110 transition-transform pulse-glow" />
            <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">94.5%</div>
            <p className="text-gray-600 dark:text-gray-300">Resolution Rate</p>
          </div>
          <div className="card-3d p-8 rounded-2xl text-center group">
            <Clock className="w-12 h-12 text-blue-500 mx-auto mb-4 group-hover:scale-110 transition-transform pulse-glow" />
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">2.4</div>
            <p className="text-gray-600 dark:text-gray-300">Avg Resolution (Days)</p>
          </div>
          <div className="card-3d p-8 rounded-2xl text-center group">
            <Users className="w-12 h-12 text-purple-500 mx-auto mb-4 group-hover:scale-110 transition-transform pulse-glow" />
            <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">1,247</div>
            <p className="text-gray-600 dark:text-gray-300">Active Students</p>
          </div>
          <div className="card-3d p-8 rounded-2xl text-center group">
            <AlertTriangle className="w-12 h-12 text-orange-500 mx-auto mb-4 group-hover:scale-110 transition-transform pulse-glow" />
            <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">4.2/5</div>
            <p className="text-gray-600 dark:text-gray-300">Satisfaction Rating</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Complaints by Category */}
          <div className="card-3d p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-8 text-center">Complaints by Category</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Resolution Speed by Department */}
          <div className="card-3d p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-8 text-center">Resolution Speed by Department</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={resolutionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="department" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="avgDays" fill="#3B82F6" name="Avg Days" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Trends */}
        <div className="card-3d p-8 rounded-2xl mt-8">
          <h3 className="text-2xl font-bold mb-6">Key Insights</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-card p-6 rounded-xl">
              <h4 className="text-lg font-semibold mb-4 text-green-600">📈 Positive Trends</h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• 23% faster resolution times this month</li>
                <li>• 15% increase in student satisfaction</li>
                <li>• 89% of issues resolved within SLA</li>
                <li>• Proactive maintenance reduced repeat issues</li>
              </ul>
            </div>
            <div className="glass-card p-6 rounded-xl">
              <h4 className="text-lg font-semibold mb-4 text-orange-600">⚠️ Areas for Improvement</h4>
              <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                <li>• Academic complaints take 40% longer</li>
                <li>• Weekend response times need improvement</li>
                <li>• 12% of complaints are repeat issues</li>
                <li>• Communication updates can be more frequent</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
 