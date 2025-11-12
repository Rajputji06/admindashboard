// src/components/Header.jsx (DARK MODE FIXED)
import React, { useState, useEffect, useRef } from 'react';
import { PowerIcon, MoonIcon, SunIcon, Squares2X2Icon, BellAlertIcon } from '@heroicons/react/24/outline';

const Header = ({ onLogout }) => {
  // Dark mode state
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  // Notification dropdown state
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);

  // User profile dropdown state
  const [showUserMenu, setShowUserMenu] = useState(false);
  const userMenuRef = useRef(null);

  // App menu dropdown state
  const [showAppMenu, setShowAppMenu] = useState(false);
  const appMenuRef = useRef(null);

  // Mock notifications data
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New credential breach detected', message: 'john.doe@acme.com found in recent breach', time: '5 min ago', unread: true },
    { id: 2, title: 'Vulnerability scan complete', message: 'Critical vulnerability found in SQL injection', time: '1 hour ago', unread: true },
    { id: 3, title: 'Client status updated', message: 'Acme Corp status changed to Active', time: '2 hours ago', unread: false },
  ]);

  const unreadCount = notifications.filter(n => n.unread).length;

  // Apply dark mode to body element
  useEffect(() => {
    const body = document.body;
    if (isDarkMode) {
      body.style.backgroundColor = '#1f2937';
      body.style.color = '#f3f4f6';
    } else {
      body.style.backgroundColor = '';
      body.style.color = '';
    }
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
      if (appMenuRef.current && !appMenuRef.current.contains(event.target)) {
        setShowAppMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  const handleMarkAsRead = (notificationId) => {
    setNotifications(notifications.map(n => 
      n.id === notificationId ? { ...n, unread: false } : n
    ));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const handleLogout = () => {
    onLogout();
  };

  return (
    <header className={`flex items-center justify-between p-4 border-b shadow-sm sticky top-0 z-10 transition-colors ${
      isDarkMode 
        ? 'bg-gray-800 border-gray-700' 
        : 'bg-white border-gray-200'
    }`}>
      
      {/* 1. Logo and Text */}
      <div className="flex items-center space-x-6">
        <h1 className={`text-2xl font-extrabold tracking-tight ${
          isDarkMode ? 'text-blue-400' : 'text-blue-600'
        }`}>
          MAYONG
        </h1>
        <span className={`text-sm font-medium hidden sm:block ${
          isDarkMode ? 'text-gray-300' : 'text-gray-500'
        }`}>
          AI-based Dark Web Monitoring Platform
        </span>
      </div>

      {/* 2. Action Icons and Profile */}
      <div className="flex items-center space-x-4">
        
        {/* Theme Toggle */}
        <button 
          onClick={handleToggleTheme}
          className={`p-2 rounded-full transition-colors ${
            isDarkMode 
              ? 'text-yellow-400 hover:text-yellow-300 hover:bg-gray-700' 
              : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
          }`}
          title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDarkMode ? (
            <SunIcon className="h-6 w-6" />
          ) : (
            <MoonIcon className="h-6 w-6" />
          )}
        </button>

        {/* App Menu Dropdown */}
        <div className="relative" ref={appMenuRef}>
          <button 
            onClick={() => setShowAppMenu(!showAppMenu)}
            className={`p-2 rounded-full transition-colors ${
              isDarkMode 
                ? 'text-gray-300 hover:text-white hover:bg-gray-700' 
                : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
            }`}
            title="App Menu"
          >
            <Squares2X2Icon className="h-6 w-6" />
          </button>

          {showAppMenu && (
            <div className={`absolute right-0 mt-2 w-56 rounded-lg shadow-xl border py-2 z-50 ${
              isDarkMode 
                ? 'bg-gray-800 border-gray-700' 
                : 'bg-white border-gray-200'
            }`}>
              <div className={`px-4 py-2 border-b ${
                isDarkMode ? 'border-gray-700' : 'border-gray-100'
              }`}>
                <p className={`text-sm font-semibold ${
                  isDarkMode ? 'text-gray-200' : 'text-gray-700'
                }`}>Quick Actions</p>
              </div>
              <button 
                onClick={() => { setShowAppMenu(false); alert('Dashboard view'); }}
                className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                  isDarkMode 
                    ? 'text-gray-300 hover:bg-gray-700' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                📊 Dashboard
              </button>
              <button 
                onClick={() => { setShowAppMenu(false); alert('Reports view'); }}
                className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                  isDarkMode 
                    ? 'text-gray-300 hover:bg-gray-700' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                📈 Reports
              </button>
              <button 
                onClick={() => { setShowAppMenu(false); alert('Settings view'); }}
                className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                  isDarkMode 
                    ? 'text-gray-300 hover:bg-gray-700' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                ⚙️ Settings
              </button>
              <button 
                onClick={() => { setShowAppMenu(false); alert('Help center'); }}
                className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                  isDarkMode 
                    ? 'text-gray-300 hover:bg-gray-700' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                ❓ Help Center
              </button>
            </div>
          )}
        </div>

        {/* Notifications Dropdown */}
        <div className="relative" ref={notificationRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className={`relative p-2 rounded-full transition-colors ${
              isDarkMode 
                ? 'text-gray-300 hover:text-white hover:bg-gray-700' 
                : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
            }`}
            title="Notifications"
          >
            <BellAlertIcon className="h-6 w-6" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500 border border-white"></span>
            )}
          </button>

          {showNotifications && (
            <div className={`absolute right-0 mt-2 w-80 rounded-lg shadow-xl border z-50 ${
              isDarkMode 
                ? 'bg-gray-800 border-gray-700' 
                : 'bg-white border-gray-200'
            }`}>
              <div className={`flex items-center justify-between px-4 py-3 border-b ${
                isDarkMode ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <h3 className={`text-sm font-semibold ${
                  isDarkMode ? 'text-gray-200' : 'text-gray-700'
                }`}>
                  Notifications {unreadCount > 0 && `(${unreadCount})`}
                </h3>
                {unreadCount > 0 && (
                  <button 
                    onClick={handleMarkAllAsRead}
                    className="text-xs text-blue-600 hover:text-blue-800"
                  >
                    Mark all as read
                  </button>
                )}
              </div>
              
              <div className="max-h-96 overflow-y-auto">
                {notifications.length > 0 ? (
                  notifications.map(notification => (
                    <div 
                      key={notification.id}
                      className={`px-4 py-3 border-b cursor-pointer ${
                        isDarkMode 
                          ? `border-gray-700 hover:bg-gray-700 ${notification.unread ? 'bg-gray-700' : ''}` 
                          : `border-gray-100 hover:bg-gray-50 ${notification.unread ? 'bg-blue-50' : ''}`
                      }`}
                      onClick={() => handleMarkAsRead(notification.id)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className={`text-sm font-medium ${
                            isDarkMode ? 'text-gray-200' : 'text-gray-900'
                          }`}>{notification.title}</p>
                          <p className={`text-xs mt-1 ${
                            isDarkMode ? 'text-gray-400' : 'text-gray-600'
                          }`}>{notification.message}</p>
                          <p className={`text-xs mt-1 ${
                            isDarkMode ? 'text-gray-500' : 'text-gray-400'
                          }`}>{notification.time}</p>
                        </div>
                        {notification.unread && (
                          <span className="h-2 w-2 rounded-full bg-blue-600 mt-1"></span>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className={`px-4 py-8 text-center text-sm ${
                    isDarkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    No notifications
                  </div>
                )}
              </div>
              
              <div className={`px-4 py-2 border-t text-center ${
                isDarkMode ? 'border-gray-700' : 'border-gray-200'
              }`}>
                <button className="text-xs text-blue-600 hover:text-blue-800">
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>
        
        {/* User Profile Dropdown */}
        <div className="relative" ref={userMenuRef}>
          <button 
            onClick={() => setShowUserMenu(!showUserMenu)} 
            className="relative p-0 rounded-full overflow-hidden" 
            title="User Profile"
          >
            <img 
              src="https://via.placeholder.com/40/8c72ff/ffffff?text=U"
              alt="User Avatar"
              className="h-9 w-9 object-cover rounded-full border-2 border-blue-200"
            />
            <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-green-500 border border-white"></span>
          </button>

          {showUserMenu && (
            <div className={`absolute right-0 mt-2 w-56 rounded-lg shadow-xl border py-2 z-50 ${
              isDarkMode 
                ? 'bg-gray-800 border-gray-700' 
                : 'bg-white border-gray-200'
            }`}>
              <div className={`px-4 py-3 border-b ${
                isDarkMode ? 'border-gray-700' : 'border-gray-100'
              }`}>
                <p className={`text-sm font-semibold ${
                  isDarkMode ? 'text-gray-200' : 'text-gray-900'
                }`}>Admin User</p>
                <p className={`text-xs ${
                  isDarkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>admin@mayong.com</p>
              </div>
              
              <button 
                onClick={() => { setShowUserMenu(false); alert('Profile settings'); }}
                className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                  isDarkMode 
                    ? 'text-gray-300 hover:bg-gray-700' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                👤 My Profile
              </button>
              <button 
                onClick={() => { setShowUserMenu(false); alert('Account settings'); }}
                className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                  isDarkMode 
                    ? 'text-gray-300 hover:bg-gray-700' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                ⚙️ Account Settings
              </button>
              <button 
                onClick={() => { setShowUserMenu(false); alert('Preferences'); }}
                className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                  isDarkMode 
                    ? 'text-gray-300 hover:bg-gray-700' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                🎨 Preferences
              </button>
              
              <div className={`border-t mt-2 ${
                isDarkMode ? 'border-gray-700' : 'border-gray-100'
              }`}></div>
              
              <button 
                onClick={() => { setShowUserMenu(false); alert('Help & Support'); }}
                className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                  isDarkMode 
                    ? 'text-gray-300 hover:bg-gray-700' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                💬 Help & Support
              </button>
            </div>
          )}
        </div>

        {/* 3. Logout Button */}
        <button
          onClick={handleLogout}
          className={`hidden sm:flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 ${
            isDarkMode
              ? 'text-red-400 border border-red-400 bg-gray-800 hover:bg-gray-700'
              : 'text-red-600 border border-red-300 bg-white hover:bg-red-50 hover:text-red-700'
          }`}
          title="Logout"
        >
          <PowerIcon className="h-5 w-5 mr-2" />
          Logout
        </button>

      </div>
    </header>
  );
};

export default Header;