import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import Navbar from '../components/common/Navbar';
import {
  Trophy, Target, BookOpen, Star,
  TrendingUp, Award, CheckCircle, Clock
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    points: 0,
    level: 1,
    completedChallenges: 0,
    completedModules: 0,
    rank: 0,
    badges: [],
  });

  // Mock data - will be replaced with API calls
  useEffect(() => {
    setStats({
      points: user?.points || 250,
      level: user?.level || 3,
      completedChallenges: user?.completedChallenges?.length || 5,
      completedModules: user?.completedModules?.length || 2,
      rank: 12,
      badges: ['🌱', '♻️', '💧', '⚡'],
    });
  }, [user]);

  // Recent activities mock data
  const recentActivities = [
    {
      icon: '🌳',
      title: 'Planted a Tree',
      points: '+50 pts',
      time: '2 hours ago',
      color: 'bg-eco-50 text-eco-600',
    },
    {
      icon: '♻️',
      title: 'Recycling Challenge',
      points: '+30 pts',
      time: 'Yesterday',
      color: 'bg-blue-50 text-blue-600',
    },
    {
      icon: '📚',
      title: 'Completed Climate Module',
      points: '+100 pts',
      time: '2 days ago',
      color: 'bg-purple-50 text-purple-600',
    },
    {
      icon: '💧',
      title: 'Water Conservation Quiz',
      points: '+20 pts',
      time: '3 days ago',
      color: 'bg-cyan-50 text-cyan-600',
    },
  ];

  // Quick action cards
  const quickActions = [
    {
      title: 'Learning Modules',
      description: 'Continue your eco education',
      icon: BookOpen,
      link: '/modules',
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Eco Challenges',
      description: 'Complete challenges & earn points',
      icon: Target,
      link: '/challenges',
      color: 'from-eco-500 to-eco-600',
    },
    {
      title: 'Leaderboard',
      description: 'See your ranking',
      icon: Trophy,
      link: '/leaderboard',
      color: 'from-yellow-500 to-yellow-600',
    },
  ];

  // Calculate level progress percentage
  const levelProgress = ((stats.points % 100) / 100) * 100;

  return (
    <div className="min-h-screen bg-eco-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Welcome Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-gray-800">
            Welcome back, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-gray-500 mt-1">
            Keep up the great work on your eco journey!
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

          {/* Points */}
          <div className="bg-white rounded-2xl p-5 shadow-sm card-hover">
            <div className="flex items-center justify-between mb-3">
              <div className="bg-yellow-100 p-2 rounded-lg">
                <Star className="w-5 h-5 text-yellow-600" />
              </div>
              <span className="text-xs text-eco-500 font-medium">Total</span>
            </div>
            <p className="text-2xl font-bold text-gray-800">{stats.points}</p>
            <p className="text-sm text-gray-500">Points Earned</p>
          </div>

          {/* Level */}
          <div className="bg-white rounded-2xl p-5 shadow-sm card-hover">
            <div className="flex items-center justify-between mb-3">
              <div className="bg-eco-100 p-2 rounded-lg">
                <TrendingUp className="w-5 h-5 text-eco-600" />
              </div>
              <span className="text-xs text-eco-500 font-medium">Current</span>
            </div>
            <p className="text-2xl font-bold text-gray-800">
              Level {stats.level}
            </p>
            <p className="text-sm text-gray-500">Eco Warrior</p>
          </div>

          {/* Challenges */}
          <div className="bg-white rounded-2xl p-5 shadow-sm card-hover">
            <div className="flex items-center justify-between mb-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <CheckCircle className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-xs text-eco-500 font-medium">Done</span>
            </div>
            <p className="text-2xl font-bold text-gray-800">
              {stats.completedChallenges}
            </p>
            <p className="text-sm text-gray-500">Challenges</p>
          </div>

          {/* Rank */}
          <div className="bg-white rounded-2xl p-5 shadow-sm card-hover">
            <div className="flex items-center justify-between mb-3">
              <div className="bg-orange-100 p-2 rounded-lg">
                <Trophy className="w-5 h-5 text-orange-600" />
              </div>
              <span className="text-xs text-eco-500 font-medium">Global</span>
            </div>
            <p className="text-2xl font-bold text-gray-800">#{stats.rank}</p>
            <p className="text-sm text-gray-500">Leaderboard</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

          {/* Level Progress */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-800">Level Progress</h2>
              <Award className="w-5 h-5 text-eco-500" />
            </div>
            <div className="text-center mb-4">
              <div className="w-20 h-20 bg-eco-500 rounded-full flex items-center 
                justify-center mx-auto mb-3 shadow-lg">
                <span className="text-white text-2xl font-bold">
                  {stats.level}
                </span>
              </div>
              <p className="text-gray-600 font-medium">Eco Warrior</p>
            </div>
            <div className="mb-2 flex justify-between text-sm text-gray-500">
              <span>{stats.points % 100} / 100 pts</span>
              <span>Next Level</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-eco-400 to-eco-600 
                  h-3 rounded-full transition-all duration-500"
                style={{ width: `${levelProgress}%` }}
              />
            </div>
          </div>

          {/* Badges */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-800">My Badges</h2>
              <span className="text-xs bg-eco-100 text-eco-600 
                px-2 py-1 rounded-full font-medium">
                {stats.badges.length} earned
              </span>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {stats.badges.map((badge, index) => (
                <div
                  key={index}
                  className="w-12 h-12 bg-eco-50 rounded-xl flex 
                    items-center justify-center text-2xl card-hover"
                >
                  {badge}
                </div>
              ))}
              {/* Locked badges */}
              {[...Array(4 - stats.badges.length)].map((_, index) => (
                <div
                  key={`locked-${index}`}
                  className="w-12 h-12 bg-gray-100 rounded-xl flex 
                    items-center justify-center text-gray-300"
                >
                  🔒
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-4 text-center">
              Complete more challenges to unlock badges!
            </p>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-800">Recent Activity</h2>
              <Clock className="w-5 h-5 text-gray-400" />
            </div>
            <div className="space-y-3">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className={`w-9 h-9 ${activity.color} rounded-lg 
                    flex items-center justify-center text-lg flex-shrink-0`}>
                    {activity.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-700 truncate">
                      {activity.title}
                    </p>
                    <p className="text-xs text-gray-400">{activity.time}</p>
                  </div>
                  <span className="text-xs font-bold text-eco-600 flex-shrink-0">
                    {activity.points}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.link}
                className={`bg-gradient-to-r ${action.color} text-white 
                  rounded-2xl p-6 card-hover flex items-center gap-4`}
              >
                <div className="bg-white/20 p-3 rounded-xl">
                  <action.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-lg">{action.title}</p>
                  <p className="text-white/80 text-sm">{action.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;