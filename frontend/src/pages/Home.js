import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import {
  Leaf, BookOpen, Target, Trophy,
  Users, Award, ArrowRight, Globe,
  Droplets, Zap, Recycle, TreePine
} from 'lucide-react';

const Home = () => {
  // Features data
  const features = [
    {
      icon: BookOpen,
      title: 'Interactive Modules',
      description: 'Learn about climate change, waste management, water conservation and more through engaging lessons.',
      color: 'bg-blue-50 text-blue-600',
    },
    {
      icon: Target,
      title: 'Eco Challenges',
      description: 'Complete real-world challenges like planting trees, avoiding plastic, and saving electricity.',
      color: 'bg-eco-50 text-eco-600',
    },
    {
      icon: Trophy,
      title: 'Earn Rewards',
      description: 'Collect points, badges, and climb the leaderboard as you complete eco-friendly activities.',
      color: 'bg-yellow-50 text-yellow-600',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Compete with classmates and work together towards a greener, more sustainable future.',
      color: 'bg-purple-50 text-purple-600',
    },
  ];

  // Topics data
  const topics = [
    { icon: Globe, label: 'Climate Change', color: 'bg-blue-100 text-blue-700' },
    { icon: Recycle, label: 'Waste Management', color: 'bg-orange-100 text-orange-700' },
    { icon: Droplets, label: 'Water Conservation', color: 'bg-cyan-100 text-cyan-700' },
    { icon: Zap, label: 'Renewable Energy', color: 'bg-yellow-100 text-yellow-700' },
    { icon: TreePine, label: 'Biodiversity', color: 'bg-eco-100 text-eco-700' },
  ];

  // Stats data
  const stats = [
    { value: '500+', label: 'Students' },
    { value: '50+', label: 'Challenges' },
    { value: '5', label: 'Modules' },
    { value: '1000+', label: 'Points Earned' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-eco-600 via-eco-500 to-eco-400 
        text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 p-4 rounded-full">
              <Leaf className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to <span className="text-yellow-300">EcoQuest</span>
          </h1>
          <p className="text-xl md:text-2xl text-eco-100 mb-4 max-w-3xl mx-auto">
            Gamified Environmental Education Platform
          </p>
          <p className="text-eco-200 mb-10 max-w-2xl mx-auto text-lg">
            Learn about sustainability, complete eco challenges, earn badges,
            and compete with classmates to make our planet greener! 🌍
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/signup"
              className="flex items-center justify-center gap-2 px-8 py-4 
                bg-white text-eco-600 font-bold rounded-xl hover:bg-eco-50 
                transition-all duration-200 text-lg shadow-lg"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 px-8 py-4 
                bg-eco-700 text-white font-bold rounded-xl hover:bg-eco-800 
                transition-all duration-200 text-lg"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-eco-700 py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-eco-200 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Why Choose EcoQuest?
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              A fun and interactive way to learn about environmental sustainability
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="card-hover bg-white border border-gray-100 
                  rounded-2xl p-6 shadow-sm"
              >
                <div className={`w-12 h-12 ${feature.color} rounded-xl 
                  flex items-center justify-center mb-4`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topics Section */}
      <section className="py-20 px-4 bg-eco-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              What You'll Learn
            </h2>
            <p className="text-gray-500 text-lg">
              Explore these important environmental topics
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {topics.map((topic, index) => (
              <div
                key={index}
                className={`flex items-center gap-3 px-6 py-4 
                  ${topic.color} rounded-2xl font-semibold text-lg
                  card-hover cursor-pointer`}
              >
                <topic.icon className="w-6 h-6" />
                {topic.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-eco-600 to-eco-500">
        <div className="max-w-4xl mx-auto text-center text-white">
          <Award className="w-16 h-16 mx-auto mb-6 text-yellow-300" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Eco Journey?
          </h2>
          <p className="text-eco-100 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of students making a difference.
            Complete challenges, earn badges, and help save our planet!
          </p>
          <Link
            to="/signup"
            className="inline-flex items-center gap-2 px-10 py-4 
              bg-white text-eco-600 font-bold rounded-xl hover:bg-eco-50 
              transition-all duration-200 text-lg shadow-lg"
          >
            Join EcoQuest Now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-eco-900 text-eco-200 py-8 px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Leaf className="w-5 h-5 text-eco-400" />
          <span className="text-white font-bold text-lg">EcoQuest</span>
        </div>
        <p className="text-sm">
          © 2024 EcoQuest. Building a greener future through education.
        </p>
      </footer>
    </div>
  );
};

export default Home;