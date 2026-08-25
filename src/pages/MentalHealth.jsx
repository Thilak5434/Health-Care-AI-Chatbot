import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Brain, 
  Heart, 
  Smile, 
  Frown, 
  Meh, 
  TrendingUp, 
  Calendar,
  Activity,
  BookOpen,
  Phone,
  Users
} from 'lucide-react'

const MentalHealth = () => {
  const [currentMood, setCurrentMood] = useState(null)
  const [moodHistory, setMoodHistory] = useState([
    { date: '2024-01-15', mood: 'happy', note: 'Had a great workout session' },
    { date: '2024-01-14', mood: 'neutral', note: 'Regular day at work' },
    { date: '2024-01-13', mood: 'sad', note: 'Feeling a bit stressed' },
    { date: '2024-01-12', mood: 'happy', note: 'Spent time with family' },
    { date: '2024-01-11', mood: 'neutral', note: 'Productive day' },
  ])

  const [assessment, setAssessment] = useState({
    sleep: 7,
    stress: 5,
    energy: 6,
    social: 7,
    exercise: 6
  })

  const moodOptions = [
    { value: 'happy', label: 'Happy', icon: Smile, color: 'text-green-500', bgColor: 'bg-green-100' },
    { value: 'neutral', label: 'Neutral', icon: Meh, color: 'text-yellow-500', bgColor: 'bg-yellow-100' },
    { value: 'sad', label: 'Sad', icon: Frown, color: 'text-red-500', bgColor: 'bg-red-100' },
  ]

  const resources = [
    {
      title: 'Crisis Helpline',
      description: '24/7 support for mental health emergencies',
      icon: Phone,
      color: 'from-red-500 to-pink-500',
      action: 'Call Now',
      number: '988'
    },
    {
      title: 'Therapy Resources',
      description: 'Find licensed mental health professionals',
      icon: Users,
      color: 'from-blue-500 to-cyan-500',
      action: 'Find Therapist'
    },
    {
      title: 'Self-Help Guides',
      description: 'Evidence-based mental health resources',
      icon: BookOpen,
      color: 'from-green-500 to-emerald-500',
      action: 'Read More'
    },
    {
      title: 'Support Groups',
      description: 'Connect with others facing similar challenges',
      icon: Users,
      color: 'from-purple-500 to-pink-500',
      action: 'Join Group'
    }
  ]

  const handleMoodSelect = (mood) => {
    setCurrentMood(mood)
    const today = new Date().toISOString().split('T')[0]
    const newEntry = {
      date: today,
      mood: mood.value,
      note: `Mood recorded: ${mood.label}`
    }
    setMoodHistory(prev => [newEntry, ...prev.slice(0, 4)])
  }

  const handleAssessmentChange = (key, value) => {
    setAssessment(prev => ({ ...prev, [key]: parseInt(value) }))
  }

  const getMoodIcon = (mood) => {
    const moodOption = moodOptions.find(option => option.value === mood)
    const Icon = moodOption?.icon || Meh
    return <Icon className="w-5 h-5" />
  }

  const getMoodColor = (mood) => {
    const moodOption = moodOptions.find(option => option.value === mood)
    return moodOption?.color || 'text-gray-500'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Mental Health & Wellness
        </h1>
        <p className="text-gray-600">
          Track your mood, assess your mental wellness, and access support resources
        </p>
      </motion.div>

      {/* Mood Tracker */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="health-card"
      >
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-800">How are you feeling today?</h2>
            <p className="text-gray-600">Track your daily mood and emotional wellbeing</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {moodOptions.map((mood) => {
            const Icon = mood.icon
            return (
              <button
                key={mood.value}
                onClick={() => handleMoodSelect(mood)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  currentMood?.value === mood.value
                    ? 'border-purple-500 bg-purple-50'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-8 h-8 ${mood.color}`} />
                  <span className="font-medium text-gray-800">{mood.label}</span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Mood History */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Mood History</h3>
          <div className="space-y-3">
            {moodHistory.map((entry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getMoodColor(entry.mood)}`}>
                    {getMoodIcon(entry.mood)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">{entry.date}</p>
                    <p className="text-sm text-gray-600">{entry.note}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Wellness Assessment */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="health-card"
      >
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Wellness Assessment</h2>
        <div className="space-y-6">
          {Object.entries(assessment).map(([key, value]) => (
            <div key={key} className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm font-medium text-gray-700 capitalize">
                  {key} Level
                </label>
                <span className="text-sm text-gray-600">{value}/10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={value}
                onChange={(e) => handleAssessmentChange(key, e.target.value)}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Low</span>
                <span>High</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-medium text-blue-800 mb-2">Assessment Summary</h3>
          <p className="text-sm text-blue-700">
            Based on your responses, your overall wellness score is{' '}
            <span className="font-semibold">
              {Math.round(Object.values(assessment).reduce((a, b) => a + b, 0) / Object.keys(assessment).length)}
              /10
            </span>
          </p>
        </div>
      </motion.div>

      {/* Resources */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {resources.map((resource, index) => {
          const Icon = resource.icon
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * index }}
              className="health-card hover:scale-105 transition-transform duration-200"
            >
              <div className={`w-12 h-12 bg-gradient-to-r ${resource.color} rounded-lg flex items-center justify-center mb-4`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {resource.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {resource.description}
              </p>
              <button className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
                {resource.action}
                {resource.number && `: ${resource.number}`}
              </button>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Emergency Notice */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="health-card bg-red-50 border border-red-200"
      >
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
            <Phone className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-red-800 mb-2">Need Immediate Help?</h3>
            <p className="text-red-700 text-sm mb-3">
              If you're experiencing a mental health crisis or having thoughts of self-harm, 
              please reach out for help immediately.
            </p>
            <div className="space-y-2">
              <p className="text-sm text-red-700">
                <strong>National Suicide Prevention Lifeline:</strong> 988
              </p>
              <p className="text-sm text-red-700">
                <strong>Crisis Text Line:</strong> Text HOME to 741741
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default MentalHealth 