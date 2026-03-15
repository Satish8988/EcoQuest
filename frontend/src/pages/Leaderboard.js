import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import { useAuth } from '../contexts/AuthContext';
import {
  Medal, Crown,
  TrendingUp
} from 'lucide-react';

const Leaderboard = () => {
  const { user } = useAuth();
  const [filter, setFilter] = useState('all');

  // Mock leaderboard data
  const students = [
    {
      rank: 1,
      name: 'Priya Sharma',
      school: 'Green Valley School',
      points: 1250,
      level: 12,
      badges: 8,
      challenges: 18,
      avatar: '🌟',
    },
    {
      rank: 2,
      name: 'Rahul Verma',
      school: 'Eco Academy',
      points: 1100,
      level: 11,
      badges: 7,
      challenges: 15,
      avatar: '🌿',
    },
    {
      rank: 3,
      name: 'Ananya Patel',
      school: 'Nature College',
      points: 980,
      level: 10,
      badges: 6,
      challenges: 14,
      avatar: '🌍',
    },
    {
      rank: 4,
      name: 'Kiran Kumar',
      school: 'Green Valley School',
      points: 850,
      level: 9,
      badges: 5,
      challenges: 12,
      avatar: '🌱',
    },
    {
      rank: 5,
      name: 'Sneha Reddy',
      school: 'Eco Academy',
      points: 720,
      level: 8,
      badges: 5,
      challenges: 10,
      avatar: '⚡',
    },
    {
      rank: 6,
      name: 'Arjun Singh',
      school: 'Nature College',
      points: 680,
      level: 7,
      badges: 4,
      challenges: 9,
      avatar: '🌊',
    },
    {
      rank: 7,
      name: 'Meera Nair',
      school: 'Green Valley School',
      points: 590,
      level: 6,
      badges: 4,
      challenges: 8,
      avatar: '🦋',
    },
    {
      rank: 8,
      name: 'Vikram Joshi',
      school: 'Eco Academy',
      points: 520,
      level: 6,
      badges: 3,
      challenges: 7,
      avatar: '🌺',
    },
    {
      rank: 9,
      name: 'Deepa Menon',
      school: 'Nature College',
      points: 480,
      level: 5,
      badges: 3,
      challenges: 7,
      avatar: '🍃',
    },
    {
      rank: 10,
      name: 'Amit Gupta',
      school: 'Green Valley School',
      points: 420,
      level: 5,
      badges: 2,
      challenges: 6,
      avatar: '🌻',
    },
    {
      rank: 11,
      name: 'Pooja Iyer',
      school: 'Eco Academy',
      points: 380,
      level: 4,
      badges: 2,
      challenges: 5,
      avatar: '🌾',
    },
    {
      rank: 12,
      name: user?.name || 'You',
      school: user?.school || 'Your School',
      points: user?.points || 250,
      level: user?.level || 3,
      badges: 2,
      challenges: 5,
      avatar: '🌿',
      isCurrentUser: true,
    },
  ];

  // Get rank medal color
  const getRankStyle = (rank) => {
    if (rank === 1) return {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      text: 'text-yellow-600',
      icon: <Crown className="w-5 h-5 text-yellow-500" />,
    };
    if (rank === 2) return {
      bg: 'bg-gray-50',
      border: 'border-gray-200',
      text: 'text-gray-500',
      icon: <Medal className="w-5 h-5 text-gray-400" />,
    };
    if (rank === 3) return {
      bg: 'bg-orange-50',
      border: 'border-orange-200',
      text: 'text-orange-500',
      icon: <Medal className="w-5 h-5 text-orange-400" />,
    };
    return {
      bg: 'bg-white',
      border: 'border-gray-100',
      text: 'text-gray-500',
      icon: null,
    };
  };

  // Top 3 podium data
  const topThree = students.slice(0, 3);

  return (
    <div className="min-h-screen bg-eco-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="mb-8 animate-fade-in text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            🏆 Leaderboard
          </h1>
          <p className="text-gray-500 mt-1">
            Top eco-friendly students ranked by points
          </p>
        </div>

        {/* Podium - Top 3 */}
        <div className="bg-gradient-to-r from-eco-600 to-eco-500 
          rounded-2xl p-6 mb-8 shadow-lg">
          <h2 className="text-white font-bold text-center mb-6 text-lg">
            🥇 Top Eco Warriors
          </h2>
          <div className="flex items-end justify-center gap-4">

            {/* 2nd Place */}
            <div className="text-center flex-1">
              <div className="w-14 h-14 bg-white/20 rounded-full flex items-center 
                justify-center text-2xl mx-auto mb-2">
                {topThree[1]?.avatar}
              </div>
              <p className="text-white font-semibold text-sm truncate px-1">
                {topThree[1]?.name}
              </p>
              <p className="text-eco-200 text-xs mb-2">
                {topThree[1]?.points} pts
              </p>
              <div className="bg-white/20 rounded-t-xl py-4 flex items-center 
                justify-center">
                <span className="text-white font-bold text-2xl">2</span>
              </div>
            </div>

            {/* 1st Place */}
            <div className="text-center flex-1">
              <Crown className="w-8 h-8 text-yellow-300 mx-auto mb-1" />
              <div className="w-16 h-16 bg-yellow-300/30 rounded-full flex 
                items-center justify-center text-3xl mx-auto mb-2 
                border-2 border-yellow-300">
                {topThree[0]?.avatar}
              </div>
              <p className="text-white font-bold text-sm truncate px-1">
                {topThree[0]?.name}
              </p>
              <p className="text-yellow-300 text-xs mb-2 font-semibold">
                {topThree[0]?.points} pts
              </p>
              <div className="bg-yellow-300/30 rounded-t-xl py-6 flex items-center 
                justify-center border-2 border-yellow-300/50">
                <span className="text-yellow-300 font-bold text-3xl">1</span>
              </div>
            </div>

            {/* 3rd Place */}
            <div className="text-center flex-1">
              <div className="w-14 h-14 bg-white/20 rounded-full flex items-center 
                justify-center text-2xl mx-auto mb-2">
                {topThree[2]?.avatar}
              </div>
              <p className="text-white font-semibold text-sm truncate px-1">
                {topThree[2]?.name}
              </p>
              <p className="text-eco-200 text-xs mb-2">
                {topThree[2]?.points} pts
              </p>
              <div className="bg-white/20 rounded-t-xl py-3 flex items-center 
                justify-center">
                <span className="text-white font-bold text-2xl">3</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6">
          {['all', 'week', 'month'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium
                transition-all duration-200 capitalize
                ${filter === f
                  ? 'bg-eco-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-eco-50'
                }`}
            >
              {f === 'all' ? 'All Time' : f === 'week' ? 'This Week' : 'This Month'}
            </button>
          ))}
        </div>

        {/* Full Leaderboard */}
        <div className="space-y-3">
          {students.map((student) => {
            const rankStyle = getRankStyle(student.rank);
            return (
              <div
                key={student.rank}
                className={`${rankStyle.bg} border-2 ${rankStyle.border}
                  rounded-2xl p-4 flex items-center gap-4 transition-all
                  duration-200 hover:shadow-md
                  ${student.isCurrentUser
                    ? 'border-eco-400 bg-eco-50 shadow-md'
                    : ''
                  }`}
              >
                {/* Rank */}
                <div className={`w-10 h-10 rounded-xl flex items-center 
                  justify-center font-bold text-lg flex-shrink-0
                  ${student.rank <= 3
                    ? 'bg-gradient-to-br from-eco-500 to-eco-600 text-white'
                    : 'bg-gray-100 text-gray-500'
                  }`}>
                  {student.rank <= 3 ? rankStyle.icon : `#${student.rank}`}
                </div>

                {/* Avatar */}
                <div className="w-10 h-10 bg-eco-100 rounded-full flex items-center 
                  justify-center text-xl flex-shrink-0">
                  {student.avatar}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className={`font-bold text-gray-800 truncate
                      ${student.isCurrentUser ? 'text-eco-700' : ''}`}>
                      {student.name}
                    </p>
                    {student.isCurrentUser && (
                      <span className="text-xs bg-eco-500 text-white 
                        px-2 py-0.5 rounded-full flex-shrink-0">
                        You
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 text-xs truncate">{student.school}</p>
                </div>

                {/* Stats */}
                <div className="hidden sm:flex items-center gap-4 flex-shrink-0">
                  <div className="text-center">
                    <p className="text-xs text-gray-400">Challenges</p>
                    <p className="font-bold text-gray-700">{student.challenges}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-400">Level</p>
                    <p className="font-bold text-gray-700">{student.level}</p>
                  </div>
                </div>

                {/* Points */}
                <div className="text-right flex-shrink-0">
                  <p className="font-bold text-eco-600 text-lg">
                    {student.points}
                  </p>
                  <p className="text-xs text-gray-400">points</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Your Ranking Card */}
        <div className="mt-8 bg-gradient-to-r from-eco-600 to-eco-500 
          rounded-2xl p-6 text-white text-center">
          <TrendingUp className="w-8 h-8 mx-auto mb-2 text-yellow-300" />
          <h3 className="font-bold text-xl mb-1">Your Current Rank: #12</h3>
          <p className="text-eco-100 text-sm mb-3">
            Complete more challenges to climb higher!
          </p>
          <div className="flex justify-center gap-6">
            <div>
              <p className="text-2xl font-bold text-yellow-300">
                {user?.points || 250}
              </p>
              <p className="text-eco-200 text-xs">Points</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-yellow-300">170</p>
              <p className="text-eco-200 text-xs">Pts to #11</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;