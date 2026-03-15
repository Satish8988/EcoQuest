import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import { useAuth } from '../contexts/AuthContext';
import {
  User, Mail, School, Star, Trophy,
  Target, Award, Edit, Save, X
} from 'lucide-react';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    school: user?.school || '',
    bio: user?.bio || '',
  });

  // All available badges
  const allBadges = [
    { emoji: '🌱', label: 'Seedling', desc: 'Complete first challenge', earned: true },
    { emoji: '♻️', label: 'Recycler', desc: 'Complete recycling challenge', earned: true },
    { emoji: '💧', label: 'Water Saver', desc: 'Complete water challenge', earned: true },
    { emoji: '⚡', label: 'Energy Saver', desc: 'Complete energy challenge', earned: true },
    { emoji: '🌳', label: 'Tree Planter', desc: 'Plant a tree challenge', earned: false },
    { emoji: '🌍', label: 'Earth Hero', desc: 'Complete all modules', earned: false },
    { emoji: '🏆', label: 'Champion', desc: 'Reach top 10', earned: false },
    { emoji: '🌟', label: 'Eco Star', desc: 'Earn 1000 points', earned: false },
  ];

  // Stats data
  const stats = [
    {
      icon: Star,
      label: 'Total Points',
      value: user?.points || 250,
      color: 'bg-yellow-100 text-yellow-600',
    },
    {
      icon: Trophy,
      label: 'Global Rank',
      value: '#12',
      color: 'bg-orange-100 text-orange-600',
    },
    {
      icon: Target,
      label: 'Challenges Done',
      value: 5,
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: Award,
      label: 'Badges Earned',
      value: 4,
      color: 'bg-eco-100 text-eco-600',
    },
  ];

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle save profile
  const handleSave = () => {
    updateUser(formData);
    setEditing(false);
    toast.success('Profile updated successfully! 🌿');
  };

  // Handle cancel edit
  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      school: user?.school || '',
      bio: user?.bio || '',
    });
    setEditing(false);
  };

  return (
    <div className="min-h-screen bg-eco-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-gray-800">My Profile 👤</h1>
          <p className="text-gray-500 mt-1">
            Manage your account and view your progress
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left Column - Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm p-6 text-center">

              {/* Avatar */}
              <div className="w-24 h-24 bg-gradient-to-br from-eco-400 to-eco-600
                rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <span className="text-white text-4xl font-bold">
                  {user?.name?.charAt(0).toUpperCase()}
                </span>
              </div>

              <h2 className="text-xl font-bold text-gray-800">{user?.name}</h2>
              <p className="text-eco-500 font-medium capitalize mt-1">
                {user?.role || 'Student'}
              </p>
              <p className="text-gray-400 text-sm mt-1">
                {user?.school || 'No school added'}
              </p>

              {/* Level Badge */}
              <div className="mt-4 inline-flex items-center gap-2 bg-eco-50
                text-eco-700 px-4 py-2 rounded-full font-semibold">
                <Award className="w-4 h-4" />
                Level {user?.level || 3} — Eco Warrior
              </div>

              {/* Level Progress */}
              <div className="mt-4">
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <span>{user?.points || 250} pts</span>
                  <span>Next: 300 pts</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-eco-400 to-eco-600
                      h-2 rounded-full"
                    style={{ width: '83%' }}
                  />
                </div>
              </div>

              {/* Edit Button */}
              {!editing ? (
                <button
                  onClick={() => setEditing(true)}
                  className="mt-5 w-full flex items-center justify-center gap-2
                    py-2.5 bg-eco-500 text-white rounded-xl font-medium
                    hover:bg-eco-600 transition-all duration-200"
                >
                  <Edit className="w-4 h-4" />
                  Edit Profile
                </button>
              ) : (
                <div className="mt-5 flex gap-2">
                  <button
                    onClick={handleSave}
                    className="flex-1 flex items-center justify-center gap-1
                      py-2.5 bg-eco-500 text-white rounded-xl font-medium
                      hover:bg-eco-600 transition-all duration-200 text-sm"
                  >
                    <Save className="w-4 h-4" />
                    Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex-1 flex items-center justify-center gap-1
                      py-2.5 bg-gray-100 text-gray-600 rounded-xl font-medium
                      hover:bg-gray-200 transition-all duration-200 text-sm"
                  >
                    <X className="w-4 h-4" />
                    Cancel
                  </button>
                </div>
              )}
            </div>

            {/* Stats Card */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mt-4">
              <h3 className="font-bold text-gray-800 mb-4">My Stats</h3>
              <div className="space-y-3">
                {stats.map((stat, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`w-9 h-9 ${stat.color} rounded-lg
                      flex items-center justify-center flex-shrink-0`}>
                      <stat.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-400">{stat.label}</p>
                    </div>
                    <p className="font-bold text-gray-800">{stat.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-6">

            {/* Edit Profile Form */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-bold text-gray-800 mb-5 text-lg">
                Profile Information
              </h3>
              <div className="space-y-4">

                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2
                      w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={!editing}
                      className="w-full pl-9 pr-4 py-2.5 border border-gray-200
                        rounded-xl focus:outline-none focus:ring-2
                        focus:ring-eco-400 disabled:bg-gray-50
                        disabled:text-gray-500 transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2
                      w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={!editing}
                      className="w-full pl-9 pr-4 py-2.5 border border-gray-200
                        rounded-xl focus:outline-none focus:ring-2
                        focus:ring-eco-400 disabled:bg-gray-50
                        disabled:text-gray-500 transition-all duration-200"
                    />
                  </div>
                </div>

                {/* School */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    School / College
                  </label>
                  <div className="relative">
                    <School className="absolute left-3 top-1/2 -translate-y-1/2
                      w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      name="school"
                      value={formData.school}
                      onChange={handleChange}
                      disabled={!editing}
                      placeholder="Your school or college"
                      className="w-full pl-9 pr-4 py-2.5 border border-gray-200
                        rounded-xl focus:outline-none focus:ring-2
                        focus:ring-eco-400 disabled:bg-gray-50
                        disabled:text-gray-500 transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Bio */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1">
                    Bio
                  </label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    disabled={!editing}
                    rows={3}
                    placeholder="Tell us about yourself..."
                    className="w-full px-4 py-2.5 border border-gray-200
                      rounded-xl focus:outline-none focus:ring-2
                      focus:ring-eco-400 disabled:bg-gray-50
                      disabled:text-gray-500 transition-all duration-200
                      resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Badges Section */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-bold text-gray-800 mb-5 text-lg">
                🏅 My Badges
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {allBadges.map((badge, index) => (
                  <div
                    key={index}
                    className={`text-center p-4 rounded-xl border-2
                      transition-all duration-200
                      ${badge.earned
                        ? 'border-eco-200 bg-eco-50 card-hover'
                        : 'border-gray-100 bg-gray-50 opacity-50'
                      }`}
                  >
                    <div className="text-3xl mb-2">
                      {badge.earned ? badge.emoji : '🔒'}
                    </div>
                    <p className={`text-xs font-bold mb-1
                      ${badge.earned ? 'text-eco-700' : 'text-gray-400'}`}>
                      {badge.label}
                    </p>
                    <p className="text-xs text-gray-400 leading-tight">
                      {badge.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Completed Challenges */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-bold text-gray-800 mb-5 text-lg">
                ✅ Completed Challenges
              </h3>
              <div className="space-y-3">
                {[
                  { title: 'Avoid Plastic for a Day', points: 30, date: 'Mar 10, 2024' },
                  { title: 'Water Conservation Week', points: 60, date: 'Mar 5, 2024' },
                  { title: 'Recycling Drive', points: 45, date: 'Feb 28, 2024' },
                  { title: 'Cycle to School', points: 35, date: 'Feb 20, 2024' },
                  { title: 'Save Electricity', points: 40, date: 'Feb 15, 2024' },
                ].map((challenge, index) => (
                  <div key={index} className="flex items-center justify-between
                    py-3 border-b border-gray-50 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-eco-100 rounded-lg flex
                        items-center justify-center">
                        <Target className="w-4 h-4 text-eco-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-700 text-sm">
                          {challenge.title}
                        </p>
                        <p className="text-xs text-gray-400">{challenge.date}</p>
                      </div>
                    </div>
                    <span className="text-eco-600 font-bold text-sm">
                      +{challenge.points} pts
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;