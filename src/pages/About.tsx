import  React from 'react';
import { Mail, Phone, MapPin, Award, Users, Clock } from 'lucide-react';

const About: React.FC = () => {
  return (
       <div id="about" className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-800 dark:to-gray-900 py-16 relative overflow-hidden"> 
      <div className="max-w-7xl mx-auto px-4">
               <div className="text-center mb-20 relative z-10">
          <div className="text-6xl mb-8 floating-animation inline-block">🎓</div>
          <h2 className="text-6xl font-bold mb-6 gradient-text">About Campus Buddy</h2>
          <p className="text-2xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed">
            Your trusted partner for efficient campus complaint management and resolution
          </p>
        </div> 

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
                   <div className="card-3d p-10 rounded-2xl"> 
            <h3 className="text-2xl font-bold mb-6">Our Mission</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Campus Buddy is designed to bridge the gap between students and administration by providing 
              a seamless platform for submitting, tracking, and resolving campus-related issues.
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              We believe in transparency, efficiency, and student satisfaction. Our platform ensures that 
              every complaint is heard, tracked, and resolved in a timely manner.
            </p>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center">
                <Award className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                <p className="text-sm font-medium">Quality Service</p>
              </div>
              <div className="text-center">
                <Users className="w-8 h-8 text-green-500 mx-auto mb-2" />
                <p className="text-sm font-medium">Student Focused</p>
              </div>
              <div className="text-center">
                <Clock className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                <p className="text-sm font-medium">Quick Resolution</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-6">How It Works</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
                <div>
                  <h4 className="font-semibold mb-2">Submit Your Complaint</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Fill out our simple form with your issue details and category
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-bold">2</div>
                <div>
                  <h4 className="font-semibold mb-2">Get Your Ticket ID</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Receive a unique ticket ID to track your complaint progress
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">3</div>
                <div>
                  <h4 className="font-semibold mb-2">Track & Resolve</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Monitor status updates and get notifications when resolved
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg">
          <h3 className="text-2xl font-bold mb-6 text-center">Contact Information</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <Mail className="w-10 h-10 text-blue-500 mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Email Support</h4>
              <p className="text-gray-600 dark:text-gray-400">support@campusbuddy.edu</p>
              <p className="text-gray-600 dark:text-gray-400">admin@campusbuddy.edu</p>
            </div>
            <div className="text-center">
              <Phone className="w-10 h-10 text-green-500 mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Phone Support</h4>
              <p className="text-gray-600 dark:text-gray-400">+1 (555) 123-4567</p>
              <p className="text-gray-600 dark:text-gray-400">24/7 Emergency Line</p>
            </div>
            <div className="text-center">
              <MapPin className="w-10 h-10 text-purple-500 mx-auto mb-4" />
              <h4 className="font-semibold mb-2">Office Location</h4>
              <p className="text-gray-600 dark:text-gray-400">Student Services Building</p>
              <p className="text-gray-600 dark:text-gray-400">Room 201, Campus University</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
 