import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Home, Info, Phone, LogIn, LayoutDashboard, Stethoscope,
  MessageSquare, Store, ClipboardList, History, Calendar, Bell,
  Users, Activity, FileText, Settings, LogOut, Menu, X, User, ChevronDown
} from 'lucide-react';

const Navbar = () => {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isHealthDropdownOpen, setIsHealthDropdownOpen] = useState(false);

  const desktopDropdownRef = useRef(null);
  const mobileDropdownRef = useRef(null);
  const healthDropdownRef = useRef(null);

  // Close dropdowns if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const isInsideDesktop = desktopDropdownRef.current && desktopDropdownRef.current.contains(event.target);
      const isInsideMobile = mobileDropdownRef.current && mobileDropdownRef.current.contains(event.target);
      
      if (!isInsideDesktop && !isInsideMobile) {
        setIsProfileDropdownOpen(false);
      }
      if (healthDropdownRef.current && !healthDropdownRef.current.contains(event.target)) {
        setIsHealthDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProfileDropdownOpen(false);
    setIsHealthDropdownOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    setIsProfileDropdownOpen(false);
    logout();
    navigate('/');
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  const isDoctor = user?.role === 'doctor';
  const isPatient = user && !isDoctor; 

  const publicLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'About', path: '/about', icon: Info },
    { name: 'Contact', path: '/contact', icon: Phone },
  ];

  const patientTopLinks = [
    { name: 'AI Analysis', path: '/analysis', icon: Stethoscope },
    { name: 'AI Chatbot', path: '/chat', icon: MessageSquare },
    { name: 'Medical Shops', path: '/shops', icon: Store },
  ];

  const patientHealthLinks = [
    { name: 'My Treatment Plans', path: '/plans', icon: ClipboardList },
    { name: 'Medical History', path: '/history', icon: History },
    { name: 'Health Reports', path: '/reports', icon: FileText },
    { name: 'Appointments', path: '/appointments', icon: Calendar },
  ];

  const doctorLinks = [
    { name: 'Patient Records', path: '/records', icon: Users },
    { name: 'Appointment Requests', path: '/requests', icon: Calendar },
    { name: 'Treatment Management', path: '/treatments', icon: Activity },
    { name: 'Reports', path: '/reports', icon: FileText },
  ];

  // --- Rendering Helpers ---
  const renderNavLinks = (isMobile = false) => {
    if (!user) {
      return publicLinks.map((link) => (
        <NavLink
          key={link.name}
          to={link.path}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-all duration-200 ease-in-out
            ${location.pathname === link.path
              ? 'bg-emerald-600 text-white shadow-md'
              : 'text-emerald-900 hover:bg-emerald-100/80 hover:text-emerald-700'
            }
            ${isMobile ? 'w-full text-base mb-1' : 'text-sm'}
          `}
        >
          <link.icon className="w-4 h-4" />
          <span>{link.name}</span>
        </NavLink>
      ));
    }

    if (isDoctor) {
      return doctorLinks.map((link) => (
        <NavLink
          key={link.name}
          to={link.path}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-all duration-200 ease-in-out
            ${location.pathname === link.path
              ? 'bg-emerald-600 text-white shadow-md'
              : 'text-emerald-900 hover:bg-emerald-100/80 hover:text-emerald-700'
            }
            ${isMobile ? 'w-full text-base mb-1' : 'text-sm'}
          `}
        >
          <link.icon className="w-4 h-4" />
          <span>{link.name}</span>
        </NavLink>
      ));
    }

    if (isPatient) {
      return (
        <>
          {patientTopLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-all duration-200 ease-in-out
                ${location.pathname === link.path
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-emerald-900 hover:bg-emerald-100/80 hover:text-emerald-700'
                }
                ${isMobile ? 'w-full text-base mb-1' : 'text-sm'}
              `}
            >
              <link.icon className="w-4 h-4" />
              <span>{link.name}</span>
            </NavLink>
          ))}

          {/* Patient Services Dropdown */}
          <div className="relative" ref={healthDropdownRef}>
            <button
              onClick={() => setIsHealthDropdownOpen(!isHealthDropdownOpen)}
              className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg font-medium transition-all duration-200 ease-in-out text-emerald-900 hover:bg-emerald-100/80 hover:text-emerald-700
                 ${isMobile ? 'w-full text-base mb-1' : 'text-sm'}
              `}
            >
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4" />
                <span>My Health</span>
              </div>
              <ChevronDown className={`w-4 h-4 transition-transform ${isHealthDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isHealthDropdownOpen && (
              <div className={`${isMobile ? 'pl-6 mt-1 space-y-1' : 'absolute left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-emerald-100 p-2 z-50'}`}>
                {patientHealthLinks.map((subLink) => (
                  <NavLink
                    key={subLink.name}
                    to={subLink.path}
                    className={`flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors
                      ${location.pathname === subLink.path
                        ? 'bg-emerald-50 text-emerald-700 font-semibold'
                        : 'text-gray-700 hover:bg-emerald-50 hover:text-emerald-600'
                      }
                    `}
                  >
                    <subLink.icon className="w-4 h-4" />
                    {subLink.name}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </>
      );
    }
  };

  const renderProfileDropdown = (assignedRef) => {
    return (
      <div className="relative" ref={assignedRef}>
        <div className="flex items-center gap-4">
          {/* Notification Icon just before Profile */}
          <button className="relative p-2 text-emerald-800 hover:bg-emerald-100/80 rounded-full transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
            </span>
          </button>

          <button
            onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
            className="flex items-center gap-2 p-1 border-2 border-emerald-200 rounded-full hover:border-emerald-400 transition-colors bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
          >
            {user.avatar ? (
              <img src={user.avatar} alt="Profile" className="w-8 h-8 rounded-full object-cover" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 text-white flex items-center justify-center font-bold shadow-sm">
                {getInitials(user.full_name || user.name || user.email)}
              </div>
            )}
          </button>
        </div>

        {isProfileDropdownOpen && (
          <div className="absolute right-0 mt-3 w-64 bg-white rounded-xl shadow-2xl border border-emerald-100 overflow-hidden z-50 transform opacity-100 scale-100 transition-all duration-200 origin-top-right">
            <div className="px-4 py-4 bg-gradient-to-br from-emerald-50 to-teal-50 border-b border-emerald-100">
              <p className="text-sm font-semibold text-gray-900 truncate">
                {user.full_name || user.name || 'User'}
              </p>
              <p className="text-sm text-gray-500 truncate">{user.email}</p>
              <span className={`inline-block mt-2 text-xs font-semibold px-2.5 py-1 rounded-full capitalize border
                ${isDoctor ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-green-50 text-green-700 border-green-200'}
              `}>
                {user.role || (isDoctor ? 'Doctor' : 'Patient')}
              </span>
            </div>

            <div className="p-2 space-y-1">
              <Link to={isDoctor ? "/doctor-dashboard" : "/patient-dashboard"} className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-emerald-50 hover:text-emerald-600 transition-colors">
                <LayoutDashboard className="w-4 h-4 text-emerald-600" /> My Dashboard
              </Link>
              <Link to="/profile" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-emerald-50 hover:text-emerald-600 transition-colors">
                <User className="w-4 h-4" /> My Profile
              </Link>
              <Link to="/settings" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-emerald-50 hover:text-emerald-600 transition-colors">
                <Settings className="w-4 h-4" /> Settings
              </Link>
            </div>

            <div className="p-2 border-t border-gray-100 bg-gray-50/50">
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-3 py-2 text-sm font-semibold text-rose-600 rounded-lg hover:bg-rose-50 hover:text-rose-700 transition-colors text-left"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <nav className="fixed w-full top-0 z-50 bg-gradient-to-r from-emerald-50/95 to-teal-50/95 border-b border-emerald-100 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-xl shadow-md group-hover:scale-105 transition-transform duration-200">
                A
              </div>
              <span className="text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-800 to-teal-800">
                AyurPulse
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-2 flex-1 justify-center px-4">
            {loading ? (
              <div className="flex space-x-4 animate-pulse">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-9 w-28 bg-emerald-200/50 rounded-lg"></div>
                ))}
              </div>
            ) : (
              renderNavLinks(false)
            )}
          </div>

          {/* Right side (Login/Profile) */}
          <div className="hidden lg:flex lg:items-center lg:justify-end min-w-[120px]">
            {loading ? (
              <div className="flex items-center gap-4">
                <div className="h-8 w-8 bg-emerald-200/50 rounded-full animate-pulse"></div>
                <div className="h-10 w-10 bg-emerald-200/50 rounded-full animate-pulse"></div>
              </div>
            ) : user ? (
              renderProfileDropdown(desktopDropdownRef)
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-full font-semibold shadow-md shadow-emerald-200 hover:bg-emerald-500 hover:shadow-lg transition-all transform hover:-translate-y-0.5"
              >
                <LogIn className="w-4 h-4" />
                Login
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            {user && !loading && (
              <div className="flex items-center gap-3 mr-2">
                <button className="p-1.5 text-emerald-800 hover:bg-emerald-100 rounded-full transition-colors">
                  <Bell className="w-5 h-5" />
                </button>
                {renderProfileDropdown(mobileDropdownRef)}
              </div>
            )}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-emerald-800 hover:bg-emerald-100 focus:outline-none transition-colors"
            >
              <span className="sr-only">Open main menu</span>
              {isMobileMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`lg:hidden bg-white border-b border-emerald-100 shadow-xl overflow-hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="px-4 pt-2 pb-4 space-y-1 max-h-[calc(100vh-64px)] overflow-y-auto">
          {!loading && renderNavLinks(true)}

          {!loading && !user && (
            <Link
              to="/login"
              className="w-full flex items-center justify-center gap-2 mt-4 bg-emerald-600 text-white px-5 py-3 rounded-xl font-semibold shadow-md hover:bg-emerald-500 transition-colors"
            >
              <LogIn className="w-5 h-5" />
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
