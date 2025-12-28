import  React from 'react';
import { useTheme } from '../context/ThemeContext';
import { translations } from '../utils/translations';
import { ArrowRight, CheckCircle, Clock, Users } from 'lucide-react';

const Home: React.FC = () => {
  const { language } = useTheme();
  const t = translations[language];

  const features = [
    {
      icon: <CheckCircle className="w-8 h-8 text-green-500" />,
      title: 'Easy Submission',
      description: 'Submit complaints quickly with our user-friendly interface'
    },
    {
      icon: <Clock className="w-8 h-8 text-blue-500" />,
      title: 'Real-time Tracking',
      description: 'Track your complaint status in real-time with detailed updates'
    },
    {
      icon: <Users className="w-8 h-8 text-purple-500" />,
      title: 'Admin Dashboard',
      description: 'Comprehensive admin tools for efficient complaint management'
    }
  ];

  return (
    <div id="home" className="min-h-screen">
           {/* Hero Section */}
      <section className="hero-bg text-white py-32 relative overflow-hidden min-h-screen flex items-center">
               <div className="absolute inset-0">
          <div className="morphing-blob absolute top-20 left-20 w-80 h-80 bg-gradient-to-r from-purple-500 to-pink-500 opacity-40 floating-animation pulse-glow"></div>
          <div className="morphing-blob absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-35 floating-animation pulse-glow" style={{ animationDelay: '-3s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] bg-gradient-to-r from-indigo-600/30 to-purple-600/30 rounded-full blur-3xl"></div>
          <div className="absolute top-10 right-10 w-40 h-40 bg-gradient-to-r from-yellow-400 to-orange-500 opacity-25 rounded-full blur-2xl floating-animation" style={{ animationDelay: '-6s' }}></div>
          <div className="absolute bottom-10 left-10 w-60 h-60 bg-gradient-to-r from-green-400 to-teal-500 opacity-25 rounded-full blur-2xl floating-animation" style={{ animationDelay: '-9s' }}></div>
        </div> 
        
        <div className="relative max-w-7xl mx-auto px-4 text-center z-10">
                   <div className="mb-12">
            <div className="text-8xl mb-8 floating-animation inline-block filter drop-shadow-2xl">🎓</div>
            <h1 className="text-6xl md:text-8xl font-black mb-8 gradient-text leading-tight tracking-tight drop-shadow-2xl">
              {t.heroTitle}
            </h1>
            <p className="text-2xl md:text-3xl mb-12 text-white font-medium max-w-4xl mx-auto drop-shadow-lg leading-relaxed">
              {t.heroSubtitle}
            </p>
          </div> 
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
                       <a
              href="#submit"
              className="btn-3d text-white px-12 py-6 rounded-xl font-black text-xl flex items-center justify-center space-x-3 shadow-2xl uppercase tracking-wide"
            >
              <span>{t.submitComplaint}</span>
              <ArrowRight className="w-7 h-7" />
            </a>
            <a
              href="#track"
              className="glass-card text-white px-12 py-6 rounded-xl font-black text-xl hover:scale-110 transition-all duration-300 flex items-center justify-center space-x-3 uppercase tracking-wide"
            >
              <span>{t.trackComplaint}</span>
            </a> 
          </div>
        </div>
      </section> 

           {/* Features Section */}
      <section className="py-32 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-slate-800 dark:to-gray-900 relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold mb-6 gradient-text">Why Choose Campus Buddy?</h2>
            <p className="text-2xl text-gray-600 dark:text-gray-400">
              Streamlined complaint management for modern campuses
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            {features.map((feature, index) => (
              <div key={index} className="card-3d p-10 rounded-2xl text-center group">
                <div className="mb-6 flex justify-center transform group-hover:scale-110 transition-transform duration-300 pulse-glow">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section> 

           {/* Stats Section */}
      <section className="py-24 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="morphing-blob absolute -top-20 -left-20 w-80 h-80 bg-white/10 floating-animation"></div>
        <div className="morphing-blob absolute -bottom-20 -right-20 w-96 h-96 bg-white/5 floating-animation" style={{ animationDelay: '-4s' }}></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-4 gap-12 text-center">
            <div className="glass-card p-8 rounded-2xl transform hover:scale-110 transition-all duration-300">
              <div className="text-6xl font-bold text-white mb-4 gradient-text">500+</div>
              <p className="text-white/90 text-lg font-medium">Complaints Resolved</p>
            </div>
            <div className="glass-card p-8 rounded-2xl transform hover:scale-110 transition-all duration-300" style={{ animationDelay: '0.2s' }}>
              <div className="text-6xl font-bold text-white mb-4 gradient-text">95%</div>
              <p className="text-white/90 text-lg font-medium">Satisfaction Rate</p>
            </div>
            <div className="glass-card p-8 rounded-2xl transform hover:scale-110 transition-all duration-300" style={{ animationDelay: '0.4s' }}>
              <div className="text-6xl font-bold text-white mb-4 gradient-text">24/7</div>
              <p className="text-white/90 text-lg font-medium">Support Available</p>
            </div>
            <div className="glass-card p-8 rounded-2xl transform hover:scale-110 transition-all duration-300" style={{ animationDelay: '0.6s' }}>
              <div className="text-6xl font-bold text-white mb-4 gradient-text">2.5</div>
              <p className="text-white/90 text-lg font-medium">Days Avg Resolution</p>
            </div>
          </div>
        </div>
      </section> 
    </div>
  );
};

export default Home;
 