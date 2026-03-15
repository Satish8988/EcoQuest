import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import {
  Target, CheckCircle, Clock, Star,
  Upload, TreePine, Zap, Droplets,
  Recycle, ShoppingBag, Bike, Sun
} from 'lucide-react';
import toast from 'react-hot-toast';

const Challenges = () => {
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [proof, setProof] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [filter, setFilter] = useState('all');

  // All challenges data
  const challenges = [
    {
      id: 1,
      title: 'Plant a Tree',
      icon: TreePine,
      category: 'nature',
      points: 50,
      difficulty: 'Easy',
      difficultyColor: 'bg-eco-100 text-eco-700',
      description: 'Plant a tree in your garden, school, or community area.',
      instructions: [
        'Choose a suitable location for planting',
        'Dig a hole twice the width of the root ball',
        'Place the tree and fill with soil',
        'Water thoroughly and take a photo',
        'Upload your proof below',
      ],
      completed: false,
      pending: false,
      color: 'from-eco-500 to-eco-600',
    },
    {
      id: 2,
      title: 'Avoid Plastic for a Day',
      icon: ShoppingBag,
      category: 'waste',
      points: 30,
      difficulty: 'Easy',
      difficultyColor: 'bg-eco-100 text-eco-700',
      description: 'Go an entire day without using any single-use plastic items.',
      instructions: [
        'Use reusable bags for shopping',
        'Carry a reusable water bottle',
        'Avoid plastic straws and cutlery',
        'Choose products with minimal packaging',
        'Document your plastic-free day',
      ],
      completed: true,
      pending: false,
      color: 'from-orange-500 to-orange-600',
    },
    {
      id: 3,
      title: 'Save Electricity',
      icon: Zap,
      category: 'energy',
      points: 40,
      difficulty: 'Medium',
      difficultyColor: 'bg-yellow-100 text-yellow-700',
      description: 'Reduce your household electricity consumption by 20% for one week.',
      instructions: [
        'Turn off lights when leaving rooms',
        'Unplug devices when not in use',
        'Use natural light during daytime',
        'Set AC/heater to energy-saving mode',
        'Take a photo of your electricity meter before and after',
      ],
      completed: false,
      pending: true,
      color: 'from-yellow-500 to-yellow-600',
    },
    {
      id: 4,
      title: 'Water Conservation Week',
      icon: Droplets,
      category: 'water',
      points: 60,
      difficulty: 'Medium',
      difficultyColor: 'bg-yellow-100 text-yellow-700',
      description: 'Practice water conservation techniques for an entire week.',
      instructions: [
        'Take showers under 5 minutes',
        'Turn off tap while brushing teeth',
        'Fix any leaking taps',
        'Collect rainwater for plants',
        'Keep a daily water usage log',
      ],
      completed: false,
      pending: false,
      color: 'from-cyan-500 to-cyan-600',
    },
    {
      id: 5,
      title: 'Recycling Drive',
      icon: Recycle,
      category: 'waste',
      points: 45,
      difficulty: 'Easy',
      difficultyColor: 'bg-eco-100 text-eco-700',
      description: 'Organize a recycling drive in your school or neighborhood.',
      instructions: [
        'Set up separate bins for paper, plastic, metal',
        'Collect recyclables for at least 3 days',
        'Take the recyclables to a recycling center',
        'Document the amount collected',
        'Upload photos of your recycling drive',
      ],
      completed: false,
      pending: false,
      color: 'from-blue-500 to-blue-600',
    },
    {
      id: 6,
      title: 'Cycle to School',
      icon: Bike,
      category: 'transport',
      points: 35,
      difficulty: 'Easy',
      difficultyColor: 'bg-eco-100 text-eco-700',
      description: 'Cycle or walk to school instead of using a vehicle for one week.',
      instructions: [
        'Plan your cycling/walking route',
        'Cycle or walk every day for a week',
        'Track your distance covered',
        'Calculate CO2 emissions saved',
        'Take a selfie at school after your journey',
      ],
      completed: false,
      pending: false,
      color: 'from-purple-500 to-purple-600',
    },
    {
      id: 7,
      title: 'Solar Energy Research',
      icon: Sun,
      category: 'energy',
      points: 70,
      difficulty: 'Hard',
      difficultyColor: 'bg-red-100 text-red-700',
      description: 'Research and present a report on solar energy benefits.',
      instructions: [
        'Research solar energy technology',
        'Find local solar energy initiatives',
        'Calculate potential savings for your home',
        'Create a presentation or report',
        'Submit your research document',
      ],
      completed: false,
      pending: false,
      color: 'from-amber-500 to-amber-600',
    },
    {
      id: 8,
      title: 'Community Clean Up',
      icon: Target,
      category: 'nature',
      points: 80,
      difficulty: 'Hard',
      difficultyColor: 'bg-red-100 text-red-700',
      description: 'Organize or participate in a community clean-up event.',
      instructions: [
        'Find or organize a local clean-up event',
        'Gather gloves, bags, and tools',
        'Clean up a park, beach, or street',
        'Properly dispose of collected waste',
        'Upload before and after photos',
      ],
      completed: false,
      pending: false,
      color: 'from-eco-600 to-eco-700',
    },
  ];

  // Filter categories
  const categories = [
    { id: 'all', label: 'All' },
    { id: 'nature', label: '🌿 Nature' },
    { id: 'waste', label: '♻️ Waste' },
    { id: 'energy', label: '⚡ Energy' },
    { id: 'water', label: '💧 Water' },
    { id: 'transport', label: '🚲 Transport' },
  ];

  // Filter challenges
  const filteredChallenges = filter === 'all'
    ? challenges
    : challenges.filter(c => c.category === filter);

  // Handle challenge submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!proof.trim()) {
      toast.error('Please provide proof of completion!');
      return;
    }
    setSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      toast.success('Challenge submitted for review! 🌿');
      setSubmitting(false);
      setSelectedChallenge(null);
      setProof('');
    }, 1500);
  };

  // Challenge Detail View
  if (selectedChallenge) {
    return (
      <div className="min-h-screen bg-eco-50">
        <Navbar />
        <div className="max-w-3xl mx-auto px-4 py-8">

          {/* Back Button */}
          <button
            onClick={() => setSelectedChallenge(null)}
            className="flex items-center gap-2 text-eco-600 font-medium
              mb-6 hover:text-eco-700 transition-colors"
          >
            ← Back to Challenges
          </button>

          {/* Challenge Header */}
          <div className={`bg-gradient-to-r ${selectedChallenge.color}
            text-white rounded-2xl p-8 mb-6`}>
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-white/20 p-4 rounded-xl">
                <selectedChallenge.icon className="w-10 h-10" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">{selectedChallenge.title}</h1>
                <p className="text-white/80 mt-1">{selectedChallenge.description}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                <Star className="w-4 h-4" /> {selectedChallenge.points} points
              </span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                {selectedChallenge.difficulty}
              </span>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              📋 How to Complete
            </h2>
            <ol className="space-y-3">
              {selectedChallenge.instructions.map((instruction, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="w-7 h-7 bg-eco-500 text-white rounded-full
                    flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {index + 1}
                  </span>
                  <p className="text-gray-600 pt-0.5">{instruction}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Submit Proof */}
          {!selectedChallenge.completed && !selectedChallenge.pending && (
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                📸 Submit Your Proof
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Describe what you did
                  </label>
                  <textarea
                    value={proof}
                    onChange={(e) => setProof(e.target.value)}
                    rows={4}
                    placeholder="Describe how you completed this challenge..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl
                      focus:outline-none focus:ring-2 focus:ring-eco-400
                      transition-all duration-200 resize-none"
                  />
                </div>

                {/* File Upload */}
                <div className="border-2 border-dashed border-gray-200 rounded-xl
                  p-6 text-center hover:border-eco-400 transition-colors">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500 text-sm">
                    Upload a photo as proof (optional)
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    id="proof-upload"
                  />
                  <label
                    htmlFor="proof-upload"
                    className="mt-2 inline-block px-4 py-2 bg-eco-50 text-eco-600
                      rounded-lg text-sm font-medium cursor-pointer hover:bg-eco-100"
                  >
                    Choose File
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 bg-eco-500 text-white font-bold
                    rounded-xl hover:bg-eco-600 transition-all duration-200
                    disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white
                        border-t-transparent rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Upload className="w-5 h-5" />
                      Submit Challenge
                    </>
                  )}
                </button>
              </form>
            </div>
          )}

          {/* Pending Status */}
          {selectedChallenge.pending && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <Clock className="w-8 h-8 text-yellow-600" />
                <div>
                  <h3 className="font-bold text-yellow-800">Under Review</h3>
                  <p className="text-yellow-600 text-sm">
                    Your submission is being reviewed by your teacher.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Completed Status */}
          {selectedChallenge.completed && (
            <div className="bg-eco-50 border border-eco-200 rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-8 h-8 text-eco-600" />
                <div>
                  <h3 className="font-bold text-eco-800">Challenge Completed!</h3>
                  <p className="text-eco-600 text-sm">
                    You earned {selectedChallenge.points} points for this challenge.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Challenges List View
  return (
    <div className="min-h-screen bg-eco-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-gray-800">Eco Challenges 🎯</h1>
          <p className="text-gray-500 mt-1">
            Complete real-world challenges and earn points!
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
            <p className="text-2xl font-bold text-eco-600">
              {challenges.filter(c => c.completed).length}
            </p>
            <p className="text-sm text-gray-500">Completed</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
            <p className="text-2xl font-bold text-yellow-600">
              {challenges.filter(c => c.pending).length}
            </p>
            <p className="text-sm text-gray-500">Pending</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
            <p className="text-2xl font-bold text-gray-600">
              {challenges.filter(c => !c.completed && !c.pending).length}
            </p>
            <p className="text-sm text-gray-500">Available</p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium
                whitespace-nowrap transition-all duration-200
                ${filter === cat.id
                  ? 'bg-eco-500 text-white'
                  : 'bg-white text-gray-600 hover:bg-eco-50'
                }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Challenges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredChallenges.map((challenge) => (
            <div
              key={challenge.id}
              className="bg-white rounded-2xl shadow-sm card-hover overflow-hidden"
            >
              {/* Challenge Header */}
              <div className={`bg-gradient-to-r ${challenge.color} p-5`}>
                <div className="flex items-center justify-between">
                  <div className="bg-white/20 p-2.5 rounded-xl">
                    <challenge.icon className="w-6 h-6 text-white" />
                  </div>
                  {challenge.completed ? (
                    <span className="bg-white text-eco-600 text-xs font-bold
                      px-2 py-1 rounded-full flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> Done
                    </span>
                  ) : challenge.pending ? (
                    <span className="bg-yellow-400 text-yellow-900 text-xs
                      font-bold px-2 py-1 rounded-full flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Pending
                    </span>
                  ) : (
                    <span className="bg-white/20 text-white text-xs font-bold
                      px-2 py-1 rounded-full">
                      +{challenge.points} pts
                    </span>
                  )}
                </div>
                <h3 className="text-white font-bold text-lg mt-3">
                  {challenge.title}
                </h3>
              </div>

              {/* Challenge Body */}
              <div className="p-5">
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                  {challenge.description}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-semibold px-2.5 py-1 
                    rounded-full ${challenge.difficultyColor}`}>
                    {challenge.difficulty}
                  </span>
                  <span className="text-sm text-eco-600 font-bold">
                    {challenge.points} points
                  </span>
                </div>
                <button
                  onClick={() => setSelectedChallenge(challenge)}
                  className={`w-full py-2.5 rounded-xl font-semibold text-sm
                    transition-all duration-200
                    ${challenge.completed
                      ? 'bg-eco-50 text-eco-600 hover:bg-eco-100'
                      : challenge.pending
                      ? 'bg-yellow-50 text-yellow-600 hover:bg-yellow-100'
                      : 'bg-eco-500 text-white hover:bg-eco-600'
                    }`}
                >
                  {challenge.completed
                    ? '✅ Completed'
                    : challenge.pending
                    ? '⏳ View Status'
                    : '🎯 Start Challenge'
                  }
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Challenges;