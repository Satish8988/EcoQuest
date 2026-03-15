import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import { useAuth } from '../contexts/AuthContext';
import {
  Users, Target, BookOpen, CheckCircle,
  Clock, Plus, Eye, Award, TrendingUp,
  X, Save
} from 'lucide-react';
import toast from 'react-hot-toast';

const AdminPanel = () => {
  const { isTeacher } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddChallenge, setShowAddChallenge] = useState(false);
  const [showAddModule, setShowAddModule] = useState(false);
  const [newChallenge, setNewChallenge] = useState({
    title: '',
    description: '',
    points: '',
    difficulty: 'Easy',
    category: 'nature',
  });
  const [newModule, setNewModule] = useState({
    title: '',
    description: '',
    duration: '',
    points: '',
  });

  // Mock data for admin panel
  const stats = [
    {
      icon: Users,
      label: 'Total Students',
      value: 48,
      color: 'bg-blue-100 text-blue-600',
      change: '+5 this week',
    },
    {
      icon: Target,
      label: 'Challenges',
      value: 8,
      color: 'bg-eco-100 text-eco-600',
      change: '3 pending approval',
    },
    {
      icon: BookOpen,
      label: 'Modules',
      value: 5,
      color: 'bg-purple-100 text-purple-600',
      change: '1 in progress',
    },
    {
      icon: Award,
      label: 'Points Awarded',
      value: 12500,
      color: 'bg-yellow-100 text-yellow-600',
      change: '+850 this week',
    },
  ];

  // Pending challenge submissions
  const pendingSubmissions = [
    {
      id: 1,
      student: 'Rahul Verma',
      challenge: 'Plant a Tree',
      submittedAt: '2 hours ago',
      proof: 'I planted a mango tree in my backyard...',
      points: 50,
    },
    {
      id: 2,
      student: 'Priya Sharma',
      challenge: 'Save Electricity',
      submittedAt: '5 hours ago',
      proof: 'Reduced electricity usage by turning off...',
      points: 40,
    },
    {
      id: 3,
      student: 'Ananya Patel',
      challenge: 'Community Clean Up',
      submittedAt: '1 day ago',
      proof: 'Organized a beach cleanup with 10 friends...',
      points: 80,
    },
  ];

  // Student progress data
  const students = [
    {
      name: 'Priya Sharma',
      email: 'priya@school.com',
      points: 1250,
      challenges: 18,
      level: 12,
      status: 'Active',
    },
    {
      name: 'Rahul Verma',
      email: 'rahul@school.com',
      points: 1100,
      challenges: 15,
      level: 11,
      status: 'Active',
    },
    {
      name: 'Ananya Patel',
      email: 'ananya@school.com',
      points: 980,
      challenges: 14,
      level: 10,
      status: 'Active',
    },
    {
      name: 'Kiran Kumar',
      email: 'kiran@school.com',
      points: 850,
      challenges: 12,
      level: 9,
      status: 'Active',
    },
    {
      name: 'Sneha Reddy',
      email: 'sneha@school.com',
      points: 720,
      challenges: 10,
      level: 8,
      status: 'Inactive',
    },
  ];

  // Tabs configuration
  const tabs = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'pending', label: 'Pending', icon: Clock, badge: pendingSubmissions.length },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'challenges', label: 'Challenges', icon: Target },
    { id: 'modules', label: 'Modules', icon: BookOpen },
  ];

  // Handle approve submission
  const handleApprove = (id) => {
    toast.success('Challenge approved! Points awarded! 🎉');
  };

  // Handle reject submission
  const handleReject = (id) => {
    toast.error('Challenge submission rejected.');
  };

  // Handle add challenge
  const handleAddChallenge = (e) => {
    e.preventDefault();
    toast.success('Challenge added successfully! 🎯');
    setShowAddChallenge(false);
    setNewChallenge({
      title: '',
      description: '',
      points: '',
      difficulty: 'Easy',
      category: 'nature',
    });
  };

  // Handle add module
  const handleAddModule = (e) => {
    e.preventDefault();
    toast.success('Module added successfully! 📚');
    setShowAddModule(false);
    setNewModule({ title: '', description: '', duration: '', points: '' });
  };

  // Redirect if not teacher
  if (!isTeacher) {
    return (
      <div className="min-h-screen bg-eco-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <div className="text-6xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Access Denied
          </h2>
          <p className="text-gray-500">
            Only teachers can access the admin panel.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-eco-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-gray-800">
            Teacher Panel 👩‍🏫
          </h1>
          <p className="text-gray-500 mt-1">
            Manage students, challenges, and learning modules
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-2xl p-5 shadow-sm">
              <div className={`w-10 h-10 ${stat.color} rounded-xl
                flex items-center justify-center mb-3`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="text-xs text-eco-500 mt-1">{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl
                text-sm font-medium whitespace-nowrap transition-all duration-200
                ${activeTab === tab.id
                  ? 'bg-eco-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-eco-50'
                }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
              {tab.badge && (
                <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold
                  ${activeTab === tab.id
                    ? 'bg-white text-eco-600'
                    : 'bg-red-500 text-white'
                  }`}>
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* Recent Activity */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-4 text-lg">
                Recent Activity
              </h3>
              <div className="space-y-4">
                {[
                  { icon: '🌳', text: 'Rahul submitted Plant a Tree challenge', time: '2h ago' },
                  { icon: '📚', text: 'Priya completed Climate Change module', time: '4h ago' },
                  { icon: '⚡', text: 'Ananya submitted Save Electricity proof', time: '1d ago' },
                  { icon: '🏆', text: 'Kiran reached Level 9', time: '2d ago' },
                  { icon: '♻️', text: 'Sneha completed Recycling Drive', time: '3d ago' },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="text-xl">{item.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm text-gray-700">{item.text}</p>
                      <p className="text-xs text-gray-400">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Students */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-4 text-lg">
                🏆 Top Students
              </h3>
              <div className="space-y-3">
                {students.slice(0, 5).map((student, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-eco-500 rounded-full flex
                      items-center justify-center text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-700 text-sm">
                        {student.name}
                      </p>
                      <p className="text-xs text-gray-400">
                        Level {student.level}
                      </p>
                    </div>
                    <span className="text-eco-600 font-bold text-sm">
                      {student.points} pts
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Pending Submissions Tab */}
        {activeTab === 'pending' && (
          <div className="space-y-4">
            <h3 className="font-bold text-gray-800 text-lg">
              Pending Approvals ({pendingSubmissions.length})
            </h3>
            {pendingSubmissions.map((submission) => (
              <div key={submission.id}
                className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-bold text-gray-800">
                      {submission.challenge}
                    </h4>
                    <p className="text-sm text-gray-500">
                      by {submission.student} • {submission.submittedAt}
                    </p>
                  </div>
                  <span className="bg-eco-100 text-eco-700 text-sm font-bold
                    px-3 py-1 rounded-full">
                    +{submission.points} pts
                  </span>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 mb-4">
                  <p className="text-sm text-gray-600 font-medium mb-1">
                    Student Proof:
                  </p>
                  <p className="text-sm text-gray-500">{submission.proof}</p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleApprove(submission.id)}
                    className="flex-1 flex items-center justify-center gap-2
                      py-2.5 bg-eco-500 text-white rounded-xl font-medium
                      hover:bg-eco-600 transition-all duration-200"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Approve & Award Points
                  </button>
                  <button
                    onClick={() => handleReject(submission.id)}
                    className="flex items-center justify-center gap-2
                      px-4 py-2.5 bg-red-50 text-red-500 rounded-xl
                      font-medium hover:bg-red-100 transition-all duration-200"
                  >
                    <X className="w-4 h-4" />
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Students Tab */}
        {activeTab === 'students' && (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h3 className="font-bold text-gray-800 text-lg">
                All Students ({students.length})
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left px-6 py-3 text-xs font-semibold
                      text-gray-500 uppercase tracking-wider">Student</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold
                      text-gray-500 uppercase tracking-wider">Points</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold
                      text-gray-500 uppercase tracking-wider">Level</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold
                      text-gray-500 uppercase tracking-wider">Challenges</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold
                      text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {students.map((student, index) => (
                    <tr key={index} className="hover:bg-gray-50
                      transition-colors duration-150">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-eco-500 rounded-full
                            flex items-center justify-center text-white
                            font-bold text-sm">
                            {student.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-gray-800 text-sm">
                              {student.name}
                            </p>
                            <p className="text-xs text-gray-400">
                              {student.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-bold text-eco-600">
                          {student.points}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="bg-eco-100 text-eco-700 text-xs
                          font-semibold px-2 py-1 rounded-full">
                          Level {student.level}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-600 text-sm">
                        {student.challenges}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-xs font-semibold px-2 py-1
                          rounded-full ${student.status === 'Active'
                            ? 'bg-eco-100 text-eco-700'
                            : 'bg-gray-100 text-gray-500'
                          }`}>
                          {student.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Challenges Tab */}
        {activeTab === 'challenges' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-800 text-lg">
                Manage Challenges
              </h3>
              <button
                onClick={() => setShowAddChallenge(true)}
                className="flex items-center gap-2 px-4 py-2.5 bg-eco-500
                  text-white rounded-xl font-medium hover:bg-eco-600
                  transition-all duration-200"
              >
                <Plus className="w-4 h-4" />
                Add Challenge
              </button>
            </div>

            {/* Add Challenge Form */}
            {showAddChallenge && (
              <div className="bg-white rounded-2xl p-6 shadow-sm mb-6
                border-2 border-eco-200">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-bold text-gray-800">
                    Add New Challenge
                  </h4>
                  <button onClick={() => setShowAddChallenge(false)}>
                    <X className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                  </button>
                </div>
                <form onSubmit={handleAddChallenge} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium
                        text-gray-600 mb-1">Challenge Title</label>
                      <input
                        type="text"
                        required
                        value={newChallenge.title}
                        onChange={(e) => setNewChallenge({
                          ...newChallenge, title: e.target.value
                        })}
                        placeholder="e.g. Plant a Tree"
                        className="w-full px-4 py-2.5 border border-gray-200
                          rounded-xl focus:outline-none focus:ring-2
                          focus:ring-eco-400"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium
                        text-gray-600 mb-1">Points</label>
                      <input
                        type="number"
                        required
                        value={newChallenge.points}
                        onChange={(e) => setNewChallenge({
                          ...newChallenge, points: e.target.value
                        })}
                        placeholder="e.g. 50"
                        className="w-full px-4 py-2.5 border border-gray-200
                          rounded-xl focus:outline-none focus:ring-2
                          focus:ring-eco-400"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium
                        text-gray-600 mb-1">Difficulty</label>
                      <select
                        value={newChallenge.difficulty}
                        onChange={(e) => setNewChallenge({
                          ...newChallenge, difficulty: e.target.value
                        })}
                        className="w-full px-4 py-2.5 border border-gray-200
                          rounded-xl focus:outline-none focus:ring-2
                          focus:ring-eco-400"
                      >
                        <option>Easy</option>
                        <option>Medium</option>
                        <option>Hard</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium
                        text-gray-600 mb-1">Category</label>
                      <select
                        value={newChallenge.category}
                        onChange={(e) => setNewChallenge({
                          ...newChallenge, category: e.target.value
                        })}
                        className="w-full px-4 py-2.5 border border-gray-200
                          rounded-xl focus:outline-none focus:ring-2
                          focus:ring-eco-400"
                      >
                        <option value="nature">Nature</option>
                        <option value="waste">Waste</option>
                        <option value="energy">Energy</option>
                        <option value="water">Water</option>
                        <option value="transport">Transport</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium
                      text-gray-600 mb-1">Description</label>
                    <textarea
                      required
                      value={newChallenge.description}
                      onChange={(e) => setNewChallenge({
                        ...newChallenge, description: e.target.value
                      })}
                      rows={3}
                      placeholder="Describe the challenge..."
                      className="w-full px-4 py-2.5 border border-gray-200
                        rounded-xl focus:outline-none focus:ring-2
                        focus:ring-eco-400 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-6 py-2.5
                      bg-eco-500 text-white rounded-xl font-medium
                      hover:bg-eco-600 transition-all duration-200"
                  >
                    <Save className="w-4 h-4" />
                    Save Challenge
                  </button>
                </form>
              </div>
            )}

            {/* Challenges List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: 'Plant a Tree', points: 50, difficulty: 'Easy', submissions: 5 },
                { title: 'Avoid Plastic', points: 30, difficulty: 'Easy', submissions: 8 },
                { title: 'Save Electricity', points: 40, difficulty: 'Medium', submissions: 3 },
                { title: 'Water Conservation', points: 60, difficulty: 'Medium', submissions: 4 },
                { title: 'Recycling Drive', points: 45, difficulty: 'Easy', submissions: 6 },
                { title: 'Community Clean Up', points: 80, difficulty: 'Hard', submissions: 2 },
              ].map((challenge, index) => (
                <div key={index} className="bg-white rounded-2xl p-5 shadow-sm
                  flex items-center justify-between">
                  <div>
                    <p className="font-bold text-gray-800">{challenge.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs bg-eco-100 text-eco-700
                        px-2 py-0.5 rounded-full font-medium">
                        {challenge.difficulty}
                      </span>
                      <span className="text-xs text-gray-400">
                        {challenge.submissions} submissions
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-eco-600">{challenge.points} pts</p>
                    <button className="text-xs text-blue-500 hover:text-blue-700
                      flex items-center gap-1 mt-1">
                      <Eye className="w-3 h-3" /> View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Modules Tab */}
        {activeTab === 'modules' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-gray-800 text-lg">
                Manage Modules
              </h3>
              <button
                onClick={() => setShowAddModule(true)}
                className="flex items-center gap-2 px-4 py-2.5 bg-eco-500
                  text-white rounded-xl font-medium hover:bg-eco-600
                  transition-all duration-200"
              >
                <Plus className="w-4 h-4" />
                Add Module
              </button>
            </div>

            {/* Add Module Form */}
            {showAddModule && (
              <div className="bg-white rounded-2xl p-6 shadow-sm mb-6
                border-2 border-eco-200">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-bold text-gray-800">Add New Module</h4>
                  <button onClick={() => setShowAddModule(false)}>
                    <X className="w-5 h-5 text-gray-400 hover:text-gray-600" />
                  </button>
                </div>
                <form onSubmit={handleAddModule} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium
                        text-gray-600 mb-1">Module Title</label>
                      <input
                        type="text"
                        required
                        value={newModule.title}
                        onChange={(e) => setNewModule({
                          ...newModule, title: e.target.value
                        })}
                        placeholder="e.g. Climate Change"
                        className="w-full px-4 py-2.5 border border-gray-200
                          rounded-xl focus:outline-none focus:ring-2
                          focus:ring-eco-400"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium
                        text-gray-600 mb-1">Duration</label>
                      <input
                        type="text"
                        required
                        value={newModule.duration}
                        onChange={(e) => setNewModule({
                          ...newModule, duration: e.target.value
                        })}
                        placeholder="e.g. 20 mins"
                        className="w-full px-4 py-2.5 border border-gray-200
                          rounded-xl focus:outline-none focus:ring-2
                          focus:ring-eco-400"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium
                        text-gray-600 mb-1">Points</label>
                      <input
                        type="number"
                        required
                        value={newModule.points}
                        onChange={(e) => setNewModule({
                          ...newModule, points: e.target.value
                        })}
                        placeholder="e.g. 100"
                        className="w-full px-4 py-2.5 border border-gray-200
                          rounded-xl focus:outline-none focus:ring-2
                          focus:ring-eco-400"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium
                      text-gray-600 mb-1">Description</label>
                    <textarea
                      required
                      value={newModule.description}
                      onChange={(e) => setNewModule({
                        ...newModule, description: e.target.value
                      })}
                      rows={3}
                      placeholder="Describe the module..."
                      className="w-full px-4 py-2.5 border border-gray-200
                        rounded-xl focus:outline-none focus:ring-2
                        focus:ring-eco-400 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-6 py-2.5
                      bg-eco-500 text-white rounded-xl font-medium
                      hover:bg-eco-600 transition-all duration-200"
                  >
                    <Save className="w-4 h-4" />
                    Save Module
                  </button>
                </form>
              </div>
            )}

            {/* Modules List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: 'Climate Change', duration: '20 mins', points: 100, students: 32 },
                { title: 'Waste Management', duration: '15 mins', points: 80, students: 28 },
                { title: 'Water Conservation', duration: '18 mins', points: 90, students: 35 },
                { title: 'Renewable Energy', duration: '22 mins', points: 110, students: 20 },
                { title: 'Biodiversity', duration: '25 mins', points: 120, students: 15 },
              ].map((module, index) => (
                <div key={index} className="bg-white rounded-2xl p-5 shadow-sm
                  flex items-center justify-between">
                  <div>
                    <p className="font-bold text-gray-800">{module.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-400">
                        ⏱ {module.duration}
                      </span>
                      <span className="text-xs text-gray-400">
                        👥 {module.students} students
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-eco-600">{module.points} pts</p>
                    <button className="text-xs text-blue-500 hover:text-blue-700
                      flex items-center gap-1 mt-1 ml-auto">
                      <Eye className="w-3 h-3" /> View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;