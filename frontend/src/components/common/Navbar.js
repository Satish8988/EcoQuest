import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  Leaf, Home, BookOpen, Target, Trophy,
  User, LogOut, Menu, X, Shield
} from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAuthenticated, isTeacher } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  // Handle logout
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Check if link is active
  const isActive = (path) => location.pathname === path;

  // Nav links for students
  const navLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: Home },
    { path: '/modules', label: 'Modules', icon: BookOpen },
    { path: '/challenges', label: 'Challenges', icon: Target },
    { path: '/leaderboard', label: 'Leaderboard', icon: Trophy },
    { path: '/profile', label: 'Profile', icon: User },
  ];

  // Add admin link for teachers
  if (isTeacher) {
    navLinks.push({ path: '/admin', label: 'Admin', icon: Shield });
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-eco-500 p-2 rounded-lg">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-eco-700">
              Eco<span className="text-eco-500">Quest</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          {isAuthenticated && (
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm 
                    font-medium transition-all duration-200 
                    ${isActive(path)
                      ? 'bg-eco-500 text-white'
                      : 'text-gray-600 hover:bg-eco-50 hover:text-eco-600'
                    }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              ))}
            </div>
          )}

          {/* Right Side */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                {/* User info */}
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-eco-500 rounded-full flex 
                    items-center justify-center">
                    <span className="text-white text-sm font-bold">
                      {user?.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="text-sm">
                    <p className="font-semibold text-gray-700">{user?.name}</p>
                    <p className="text-eco-500 text-xs capitalize">{user?.role}</p>
                  </div>
                </div>

                {/* Logout button */}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg 
                    text-sm font-medium text-red-500 hover:bg-red-50 
                    transition-all duration-200"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-eco-600 font-medium text-sm 
                    hover:bg-eco-50 rounded-lg transition-all duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 bg-eco-500 text-white font-medium 
                    text-sm rounded-lg hover:bg-eco-600 transition-all duration-200"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 
              hover:bg-eco-50 transition-all duration-200"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 
          px-4 py-3 space-y-1 animate-fade-in">
          {isAuthenticated ? (
            <>
              {navLinks.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg 
                    text-sm font-medium transition-all duration-200
                    ${isActive(path)
                      ? 'bg-eco-500 text-white'
                      : 'text-gray-600 hover:bg-eco-50 hover:text-eco-600'
                    }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              ))}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-3 py-2.5 
                  rounded-lg text-sm font-medium text-red-500 
                  hover:bg-red-50 transition-all duration-200"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium 
                  text-gray-600 hover:bg-eco-50 hover:text-eco-600"
              >
                Login
              </Link>
              <Link
                to="/signup"
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium 
                  bg-eco-500 text-white hover:bg-eco-600 text-center"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;