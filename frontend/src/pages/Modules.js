import React, { useState } from 'react';
import Navbar from '../components/common/Navbar';
import {
  Globe, Recycle, Droplets, Zap, TreePine,
  BookOpen, CheckCircle, Play, Clock, Star
} from 'lucide-react';

const Modules = () => {
  const [selectedModule, setSelectedModule] = useState(null);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  // All learning modules data
  const modules = [
    {
      id: 1,
      title: 'Climate Change',
      icon: Globe,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
      duration: '20 mins',
      points: 100,
      completed: false,
      description: 'Understand the causes and effects of climate change and what we can do.',
      content: `Climate change refers to long-term shifts in global temperatures and weather patterns. 
      While some climate change is natural, since the 1800s, human activities have been the main 
      driver of climate change, primarily due to the burning of fossil fuels like coal, oil and gas.

      🌡️ Key Facts:
      • Global temperature has risen by 1.1°C since the pre-industrial period
      • CO2 levels are at their highest in 2 million years
      • Sea levels are rising at 3.3mm per year
      • Arctic ice is melting 3x faster than the global average

      🏭 Main Causes:
      • Burning fossil fuels (coal, oil, natural gas)
      • Deforestation and land use changes
      • Industrial processes and manufacturing
      • Agriculture and livestock farming
      • Transportation and vehicles

      💚 What You Can Do:
      • Use renewable energy sources
      • Reduce, reuse, and recycle
      • Plant trees and protect forests
      • Use public transport or cycle
      • Eat less meat and dairy`,
      videoUrl: 'https://www.youtube.com/embed/G4H1N_yXBiA',
      quiz: [
        {
          question: 'What is the main human cause of climate change?',
          options: [
            'Volcanic eruptions',
            'Burning fossil fuels',
            'Ocean currents',
            'Solar activity'
          ],
          correct: 1,
        },
        {
          question: 'By how much has global temperature risen since pre-industrial times?',
          options: ['0.5°C', '1.1°C', '2.5°C', '3.0°C'],
          correct: 1,
        },
        {
          question: 'Which gas is the primary greenhouse gas?',
          options: ['Oxygen', 'Nitrogen', 'Carbon Dioxide', 'Hydrogen'],
          correct: 2,
        },
      ],
    },
    {
      id: 2,
      title: 'Waste Management',
      icon: Recycle,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600',
      duration: '15 mins',
      points: 80,
      completed: false,
      description: 'Learn about the 3Rs - Reduce, Reuse, Recycle and proper waste disposal.',
      content: `Waste management is the process of collecting, transporting, and disposing of garbage,
      sewage, and other waste products. Proper waste management is crucial for environmental health.

      ♻️ The 3Rs:
      • REDUCE - Cut down on the amount of waste you produce
      • REUSE - Use items again instead of throwing them away
      • RECYCLE - Convert waste into reusable material

      🗑️ Types of Waste:
      • Biodegradable waste (food, paper, wood)
      • Non-biodegradable waste (plastic, metal, glass)
      • Hazardous waste (chemicals, batteries, electronics)
      • Electronic waste (e-waste)

      🌍 Impact of Poor Waste Management:
      • Pollutes soil, water, and air
      • Harms wildlife and ecosystems
      • Causes health problems
      • Contributes to climate change

      💡 Smart Waste Tips:
      • Use reusable bags and bottles
      • Compost food waste
      • Buy products with less packaging
      • Properly segregate waste at home`,
      videoUrl: 'https://www.youtube.com/embed/OasbYWF4_S8',
      quiz: [
        {
          question: 'What does the first R in 3Rs stand for?',
          options: ['Recycle', 'Reuse', 'Reduce', 'Recover'],
          correct: 2,
        },
        {
          question: 'Which type of waste takes the longest to decompose?',
          options: ['Food waste', 'Paper', 'Plastic', 'Wood'],
          correct: 2,
        },
        {
          question: 'What is composting?',
          options: [
            'Burning waste',
            'Burying waste underground',
            'Converting organic waste to fertilizer',
            'Sending waste to landfill'
          ],
          correct: 2,
        },
      ],
    },
    {
      id: 3,
      title: 'Water Conservation',
      icon: Droplets,
      color: 'from-cyan-500 to-cyan-600',
      bgColor: 'bg-cyan-50',
      textColor: 'text-cyan-600',
      duration: '18 mins',
      points: 90,
      completed: true,
      description: 'Discover ways to save water and protect our most precious resource.',
      content: `Water is essential for all life on Earth. Only 3% of Earth's water is freshwater,
      and less than 1% is easily accessible. Water conservation is critical for our future.

      💧 Water Facts:
      • 71% of Earth is covered by water
      • Only 3% is freshwater
      • Less than 1% is available for human use
      • 2.2 billion people lack safe drinking water

      🚿 Water Saving Tips at Home:
      • Turn off tap while brushing teeth (saves 8L per minute)
      • Take shorter showers
      • Fix leaking taps immediately
      • Use water-efficient appliances
      • Collect rainwater for gardening

      🌱 Agricultural Water Conservation:
      • Drip irrigation systems
      • Crop rotation practices
      • Drought-resistant crops
      • Soil moisture monitoring

      ⚠️ Water Pollution Prevention:
      • Never dump chemicals down drains
      • Reduce use of fertilizers and pesticides
      • Pick up litter near waterways
      • Support clean water initiatives`,
      videoUrl: 'https://www.youtube.com/embed/oNM_oTCdFXI',
      quiz: [
        {
          question: 'What percentage of Earth\'s water is freshwater?',
          options: ['10%', '25%', '3%', '50%'],
          correct: 2,
        },
        {
          question: 'How much water can you save by turning off the tap while brushing?',
          options: ['2L per minute', '8L per minute', '15L per minute', '1L per minute'],
          correct: 1,
        },
        {
          question: 'Which irrigation method saves the most water?',
          options: [
            'Flood irrigation',
            'Sprinkler irrigation',
            'Drip irrigation',
            'Manual watering'
          ],
          correct: 2,
        },
      ],
    },
    {
      id: 4,
      title: 'Renewable Energy',
      icon: Zap,
      color: 'from-yellow-500 to-yellow-600',
      bgColor: 'bg-yellow-50',
      textColor: 'text-yellow-600',
      duration: '22 mins',
      points: 110,
      completed: false,
      description: 'Explore solar, wind, and other clean energy sources for a sustainable future.',
      content: `Renewable energy comes from natural sources that are constantly replenished.
      Unlike fossil fuels, renewable energy sources don't run out and produce little to no pollution.

      ☀️ Types of Renewable Energy:
      • Solar Energy - Power from sunlight using solar panels
      • Wind Energy - Power from wind using turbines
      • Hydroelectric - Power from flowing water
      • Geothermal - Heat from Earth's core
      • Biomass - Energy from organic materials

      📊 Renewable Energy Facts:
      • Solar panels can last 25-30 years
      • Wind energy is the fastest-growing energy source
      • Renewables could provide 90% of global electricity by 2050
      • Solar energy is now the cheapest electricity source in history

      🌍 Benefits of Renewable Energy:
      • Zero or low carbon emissions
      • Reduces air and water pollution
      • Creates jobs and economic growth
      • Provides energy independence
      • Infinite and sustainable supply

      🏠 Renewable Energy at Home:
      • Install solar panels
      • Use solar water heaters
      • Buy green energy from your provider
      • Use energy-efficient appliances`,
      videoUrl: 'https://www.youtube.com/embed/1kUE0BZtTRc',
      quiz: [
        {
          question: 'Which is the fastest-growing renewable energy source?',
          options: ['Solar', 'Wind', 'Hydroelectric', 'Geothermal'],
          correct: 1,
        },
        {
          question: 'How long can solar panels typically last?',
          options: ['5-10 years', '10-15 years', '25-30 years', '50+ years'],
          correct: 2,
        },
        {
          question: 'Which renewable energy uses heat from Earth\'s core?',
          options: ['Solar', 'Wind', 'Biomass', 'Geothermal'],
          correct: 3,
        },
      ],
    },
    {
      id: 5,
      title: 'Biodiversity',
      icon: TreePine,
      color: 'from-eco-500 to-eco-600',
      bgColor: 'bg-eco-50',
      textColor: 'text-eco-600',
      duration: '25 mins',
      points: 120,
      completed: false,
      description: 'Learn about the importance of biodiversity and protecting ecosystems.',
      content: `Biodiversity refers to the variety of life on Earth - including all plants, animals,
      fungi, and microorganisms. It is essential for healthy ecosystems and human wellbeing.

      🌿 What is Biodiversity?
      • Species diversity - variety of different species
      • Genetic diversity - variety within species
      • Ecosystem diversity - variety of habitats and ecosystems

      📉 Biodiversity Loss Facts:
      • 1 million species face extinction
      • Species are disappearing 1000x faster than natural rate
      • 75% of Earth's land has been significantly altered
      • 66% of ocean environment is heavily impacted

      🦋 Why Biodiversity Matters:
      • Provides food, medicine, and clean water
      • Regulates climate and air quality
      • Supports pollination and agriculture
      • Creates cultural and recreational value
      • Maintains ecosystem balance

      🌱 How to Protect Biodiversity:
      • Plant native plants in your garden
      • Reduce pesticide use
      • Support conservation organizations
      • Buy sustainably sourced products
      • Reduce your carbon footprint`,
      videoUrl: 'https://www.youtube.com/embed/GK_vRtHJZu4',
      quiz: [
        {
          question: 'How many species currently face extinction?',
          options: [
            '100,000',
            '500,000',
            '1 million',
            '10 million'
          ],
          correct: 2,
        },
        {
          question: 'Which is NOT a type of biodiversity?',
          options: [
            'Species diversity',
            'Genetic diversity',
            'Economic diversity',
            'Ecosystem diversity'
          ],
          correct: 2,
        },
        {
          question: 'How much faster are species disappearing compared to the natural rate?',
          options: ['10x', '100x', '500x', '1000x'],
          correct: 3,
        },
      ],
    },
  ];

  // Handle quiz answer selection
  const handleAnswer = (questionIndex, answerIndex) => {
    setQuizAnswers({ ...quizAnswers, [questionIndex]: answerIndex });
  };

  // Handle quiz submission
  const handleQuizSubmit = () => {
    let correct = 0;
    selectedModule.quiz.forEach((q, index) => {
      if (quizAnswers[index] === q.correct) correct++;
    });
    setScore(correct);
    setQuizSubmitted(true);
  };

  // Reset quiz
  const resetModule = () => {
    setSelectedModule(null);
    setQuizStarted(false);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setScore(0);
  };

  // Module Detail View
  if (selectedModule) {
    return (
      <div className="min-h-screen bg-eco-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-8">

          {/* Back Button */}
          <button
            onClick={resetModule}
            className="flex items-center gap-2 text-eco-600 font-medium 
              mb-6 hover:text-eco-700 transition-colors"
          >
            ← Back to Modules
          </button>

          {/* Module Header */}
          <div className={`bg-gradient-to-r ${selectedModule.color} 
            text-white rounded-2xl p-8 mb-6`}>
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-white/20 p-3 rounded-xl">
                <selectedModule.icon className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">{selectedModule.title}</h1>
                <p className="text-white/80">{selectedModule.description}</p>
              </div>
            </div>
            <div className="flex gap-4 text-sm">
              <span className="bg-white/20 px-3 py-1 rounded-full flex items-center gap-1">
                <Clock className="w-4 h-4" /> {selectedModule.duration}
              </span>
              <span className="bg-white/20 px-3 py-1 rounded-full flex items-center gap-1">
                <Star className="w-4 h-4" /> {selectedModule.points} points
              </span>
            </div>
          </div>

          {!quizStarted ? (
            <>
              {/* Video Section */}
              <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Play className="w-5 h-5 text-eco-500" /> Watch & Learn
                </h2>
                <div className="aspect-video rounded-xl overflow-hidden bg-gray-100">
                  <iframe
                    width="100%"
                    height="100%"
                    src={selectedModule.videoUrl}
                    title={selectedModule.title}
                    frameBorder="0"
                    allowFullScreen
                    className="rounded-xl"
                  />
                </div>
              </div>

              {/* Content Section */}
              <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-eco-500" /> Learn More
                </h2>
                <div className="prose max-w-none">
                  {selectedModule.content.split('\n').map((line, index) => (
                    <p key={index} className={`mb-2 ${
                      line.trim().startsWith('•')
                        ? 'ml-4 text-gray-600'
                        : line.trim().endsWith(':')
                        ? 'font-bold text-gray-800 mt-4'
                        : 'text-gray-600'
                    }`}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              {/* Start Quiz Button */}
              <button
                onClick={() => setQuizStarted(true)}
                className="w-full py-4 bg-eco-500 text-white font-bold 
                  rounded-2xl hover:bg-eco-600 transition-all duration-200
                  flex items-center justify-center gap-2 text-lg"
              >
                Take Quiz & Earn {selectedModule.points} Points! 🎯
              </button>
            </>
          ) : (
            /* Quiz Section */
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-800 mb-6">
                📝 Quiz: {selectedModule.title}
              </h2>

              {!quizSubmitted ? (
                <>
                  {selectedModule.quiz.map((q, qIndex) => (
                    <div key={qIndex} className="mb-8">
                      <p className="font-semibold text-gray-800 mb-3">
                        {qIndex + 1}. {q.question}
                      </p>
                      <div className="space-y-2">
                        {q.options.map((option, oIndex) => (
                          <button
                            key={oIndex}
                            onClick={() => handleAnswer(qIndex, oIndex)}
                            className={`w-full text-left px-4 py-3 rounded-xl 
                              border-2 transition-all duration-200 font-medium
                              ${quizAnswers[qIndex] === oIndex
                                ? 'border-eco-500 bg-eco-50 text-eco-700'
                                : 'border-gray-200 hover:border-eco-300 text-gray-600'
                              }`}
                          >
                            {String.fromCharCode(65 + oIndex)}. {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={handleQuizSubmit}
                    disabled={
                      Object.keys(quizAnswers).length < selectedModule.quiz.length
                    }
                    className="w-full py-4 bg-eco-500 text-white font-bold
                      rounded-2xl hover:bg-eco-600 transition-all duration-200
                      disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Submit Quiz
                  </button>
                </>
              ) : (
                /* Quiz Results */
                <div className="text-center py-8">
                  <div className={`w-24 h-24 rounded-full flex items-center 
                    justify-center mx-auto mb-4 text-4xl
                    ${score === selectedModule.quiz.length
                      ? 'bg-eco-100'
                      : score >= selectedModule.quiz.length / 2
                      ? 'bg-yellow-100'
                      : 'bg-red-100'
                    }`}>
                    {score === selectedModule.quiz.length ? '🏆' :
                      score >= selectedModule.quiz.length / 2 ? '👍' : '📚'}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    {score}/{selectedModule.quiz.length} Correct!
                  </h3>
                  <p className="text-gray-500 mb-2">
                    You earned{' '}
                    <span className="text-eco-600 font-bold">
                      {Math.round((score / selectedModule.quiz.length) *
                        selectedModule.points)} points
                    </span>
                  </p>
                  <p className="text-lg mb-6">
                    {score === selectedModule.quiz.length
                      ? '🎉 Perfect Score! Amazing!'
                      : score >= selectedModule.quiz.length / 2
                      ? '👏 Good Job! Keep learning!'
                      : '💪 Keep studying! You can do better!'}
                  </p>
                  <button
                    onClick={resetModule}
                    className="px-8 py-3 bg-eco-500 text-white font-bold
                      rounded-xl hover:bg-eco-600 transition-all duration-200"
                  >
                    Back to Modules
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Modules List View
  return (
    <div className="min-h-screen bg-eco-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-gray-800">Learning Modules 📚</h1>
          <p className="text-gray-500 mt-1">
            Complete modules to earn points and unlock badges!
          </p>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-2xl p-5 shadow-sm mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="font-semibold text-gray-700">Overall Progress</span>
            <span className="text-eco-600 font-bold">
              {modules.filter(m => m.completed).length}/{modules.length} Completed
            </span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-4">
            <div
              className="bg-gradient-to-r from-eco-400 to-eco-600 
                h-4 rounded-full transition-all duration-500"
              style={{
                width: `${(modules.filter(m => m.completed).length /
                  modules.length) * 100}%`
              }}
            />
          </div>
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module) => (
            <div
              key={module.id}
              className="bg-white rounded-2xl shadow-sm card-hover overflow-hidden"
            >
              {/* Module Header */}
              <div className={`bg-gradient-to-r ${module.color} p-6`}>
                <div className="flex items-center justify-between">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <module.icon className="w-7 h-7 text-white" />
                  </div>
                  {module.completed ? (
                    <span className="bg-white text-eco-600 text-xs font-bold 
                      px-3 py-1 rounded-full flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> Done
                    </span>
                  ) : (
                    <span className="bg-white/20 text-white text-xs font-bold 
                      px-3 py-1 rounded-full">
                      {module.points} pts
                    </span>
                  )}
                </div>
                <h3 className="text-white font-bold text-xl mt-4">
                  {module.title}
                </h3>
              </div>

              {/* Module Body */}
              <div className="p-5">
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                  {module.description}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <span className="flex items-center gap-1 text-sm text-gray-400">
                    <Clock className="w-4 h-4" /> {module.duration}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-gray-400">
                    <BookOpen className="w-4 h-4" />
                    {module.quiz.length} quiz questions
                  </span>
                </div>
                <button
                  onClick={() => setSelectedModule(module)}
                  className={`w-full py-3 rounded-xl font-semibold 
                    transition-all duration-200 flex items-center 
                    justify-center gap-2
                    ${module.completed
                      ? 'bg-eco-50 text-eco-600 hover:bg-eco-100'
                      : 'bg-eco-500 text-white hover:bg-eco-600'
                    }`}
                >
                  {module.completed ? (
                    <><CheckCircle className="w-4 h-4" /> Review Module</>
                  ) : (
                    <><Play className="w-4 h-4" /> Start Learning</>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Add Star import at top

export default Modules;