import  React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { translations } from '../utils/translations';
import AuthModal from './AuthModal';
import { Moon, Sun, Menu, X, User, LogOut, Settings } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const { user, logout, isAdmin } = useAuth();
  const { isDark, toggleTheme, language, toggleLanguage } = useTheme();
  const t = translations[language];

  const handleAuthClick = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  const navItems = [
    { label: t.home, href: '#home' },
    { label: t.submitComplaint, href: '#submit' },
    { label: t.trackComplaint, href: '#track' },
    ...(isAdmin ? [{ label: t.admin, href: '#admin' }, { label: 'Analytics', href: '#analytics' }] : []),
    { label: t.about, href: '#about' }
  ];

  return (
    <>
           <nav className="nav-glass sticky top-0 z-40"> 
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🎓</span>
              <span className="text-xl font-bold text-blue-600 dark:text-blue-400">Campus Buddy</span>
            </div>

            <div className="hidden md:flex items-center space-x-6">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="hidden md:flex items-center space-x-3">
              <button
                onClick={toggleLanguage}
                className="px-2 py-1 text-sm border rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                {language.toUpperCase()}
              </button>
              
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {user ? (
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-2 px-3 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                    <User className="w-4 h-4" />
                    <span className="text-sm">{user.email}</span>
                    {isAdmin && <Settings className="w-4 h-4 text-blue-500" />}
                  </div>
                  <button
                    onClick={logout}
                    className="flex items-center space-x-1 px-3 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>{t.logout}</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                                       <button
                        onClick={() => handleAuthClick('login')}
                        className="px-4 py-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all duration-300 hover:scale-105"
                      >
                        {t.login}
                      </button>
                      <button
                        onClick={() => handleAuthClick('register')}
                        className="px-4 py-2 btn-3d text-white rounded-lg"
                      >
                        {t.register}
                      </button> 
                </div>
              )}
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {isOpen && (
            <div className="md:hidden border-t py-4">
              <div className="flex flex-col space-y-3">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors py-2"
                  >
                    {item.label}
                  </a>
                ))}
                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={toggleLanguage}
                      className="px-2 py-1 text-sm border rounded hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      {language.toUpperCase()}
                    </button>
                    <button
                      onClick={toggleTheme}
                      className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    >
                      {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                    </button>
                  </div>
                  {!user && (
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleAuthClick('login')}
                        className="px-3 py-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors text-sm"
                      >
                        {t.login}
                      </button>
                      <button
                        onClick={() => handleAuthClick('register')}
                        className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                      >
                        {t.register}
                      </button>
                    </div>
                  )}
                </div>
                {user && (
                  <div className="pt-2 border-t">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-sm">
                        <User className="w-4 h-4" />
                        <span>{user.email}</span>
                        {isAdmin && <Settings className="w-4 h-4 text-blue-500" />}
                      </div>
                      <button
                        onClick={logout}
                        className="flex items-center space-x-1 px-3 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors text-sm"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>{t.logout}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {showAuthModal && (
        <AuthModal
          mode={authMode}
          onClose={() => setShowAuthModal(false)}
          onSwitch={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
        />
      )}
    </>
  );
};

export default Navbar;
 