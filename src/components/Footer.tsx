import  React from 'react';
import { useTheme } from '../context/ThemeContext';
import { translations } from '../utils/translations';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  const { language } = useTheme();
  const t = translations[language];

  return (
       <footer className="bg-gradient-to-r from-gray-900 via-slate-800 to-gray-900 text-white py-16 relative overflow-hidden"> 
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">🎓</span>
              <span className="text-xl font-bold">Campus Buddy</span>
            </div>
            <p className="text-gray-400 mb-4">
              Making campus life better through efficient complaint resolution and student support.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#submit" className="hover:text-white transition-colors">Submit Complaint</a></li>
              <li><a href="#track" className="hover:text-white transition-colors">Track Complaint</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Hostel Issues</li>
              <li>Laboratory Problems</li>
              <li>Library Services</li>
              <li>Canteen Feedback</li>
              <li>Academic Support</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>director@bciit.ac.in</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+ 91-11-49020144</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Campus University</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8 mt-8 text-center text-gray-400">
          <p>{t.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
 