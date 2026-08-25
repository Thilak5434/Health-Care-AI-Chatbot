import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Activity, 
  Heart, 
  Droplets, 
  Target, 
  TrendingUp, 
  Calendar,
  Plus,
  Minus,
  Clock,
  Zap,
  Scale,
  Apple
} from 'lucide-react'

const HealthTracker = () => {
  const [healthData, setHealthData] = useState({
    steps: 8420,
    calories: 1850,
    heartRate: 72,
    waterIntake: 6,
    weight: 70.5,
    sleepHours: 7.5,
    activeMinutes: 45
  })

  const [goals] = useState({
    steps: 10000,
    calories: 2000,
    waterIntake: 8,
    sleepHours: 8,
    activeMinutes: 60
  })

  const [nutrition] = useState({
    protein: 120,
    carbs: 200,
    fat: 65,
    fiber: 25
  })

  const handleIncrement = (key) => {
    setHealthData(prev => ({
      ...prev,
      [key]: prev[key] + 1
    }))
  }

  const handleDecrement = (key) => {
    setHealthData(prev => ({
      ...prev,
      [key]: Math.max(0, prev[key] - 1)
    }))
  }

  const getProgressPercentage = (current, target) => {
    return Math.min((current / target) * 100, 100)
  }

  const getProgressColor = (percentage) => {
    if (percentage >= 80) return 'bg-green-500'
    if (percentage >= 60) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const weeklyData = [
    { day: 'Mon', steps: 6500, calories: 1800, sleep: 7.5 },
    { day: 'Tue', steps: 7200, calories: 1900, sleep: 8.0 },
    { day: 'Wed', steps: 8400, calories: 1850, sleep: 6.5 },
    { day: 'Thu', steps: 7800, calories: 2000, sleep: 7.0 },
    { day: 'Fri', steps: 9200, calories: 2100, sleep: 8.5 },
    { day: 'Sat', steps: 6800, calories: 1750, sleep: 9.0 },
    { day: 'Sun', steps: 7500, calories: 1850, sleep: 7.5 },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Health & Fitness Tracker
        </h1>
        <p className="text-gray-600">
          Monitor your daily activities, nutrition, and wellness metrics
        </p>
      </motion.div>

      {/* Today's Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {[
          { key: 'steps', label: 'Steps', icon: Activity, target: goals.steps, color: 'from-green-500 to-emerald-500' },
          { key: 'calories', label: 'Calories', icon: Zap, target: goals.calories, color: 'from-orange-500 to-red-500' },
          { key: 'heartRate', label: 'Heart Rate', icon: Heart, target: 60, color: 'from-red-500 to-pink-500' },
          { key: 'activeMinutes', label: 'Active Minutes', icon: Clock, target: goals.activeMinutes, color: 'from-blue-500 to-cyan-500' }
        ].map((metric) => {
          const Icon = metric.icon
          const percentage = getProgressPercentage(healthData[metric.key], metric.target)
          return (
            <div key={metric.key} className="health-card">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 bg-gradient-to-r ${metric.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">{metric.label}</p>
                  <p className="text-2xl font-bold text-gray-800">{healthData[metric.key]}</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Target: {metric.target}</span>
                  <span className="text-gray-800 font-medium">{percentage.toFixed(0)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(percentage)}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            </div>
          )
        })}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Water Intake Tracker */}
        <div className="health-card">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
              <Droplets className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Water Intake</h3>
              <p className="text-gray-600">Track your daily hydration</p>
            </div>
          </div>
          
          <div className="text-center mb-4">
            <p className="text-3xl font-bold text-gray-800">{healthData.waterIntake}</p>
            <p className="text-gray-600">glasses today</p>
          </div>
          
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => handleDecrement('waterIntake')}
              className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleIncrement('waterIntake')}
              className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-700">
              Goal: {goals.waterIntake} glasses • {getProgressPercentage(healthData.waterIntake, goals.waterIntake).toFixed(0)}% complete
            </p>
          </div>
        </div>

        {/* Sleep Tracker */}
        <div className="health-card">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Sleep Quality</h3>
              <p className="text-gray-600">Monitor your rest</p>
            </div>
          </div>
          
          <div className="text-center mb-4">
            <p className="text-3xl font-bold text-gray-800">{healthData.sleepHours}</p>
            <p className="text-gray-600">hours last night</p>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Target: {goals.sleepHours}h</span>
              <span className="text-gray-800 font-medium">
                {getProgressPercentage(healthData.sleepHours, goals.sleepHours).toFixed(0)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(getProgressPercentage(healthData.sleepHours, goals.sleepHours))}`}
                style={{ width: `${getProgressPercentage(healthData.sleepHours, goals.sleepHours)}%` }}
              />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Nutrition Tracking */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="health-card"
      >
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
            <Apple className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Nutrition Overview</h2>
            <p className="text-gray-600">Track your daily macronutrients</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(nutrition).map(([key, value]) => (
            <div key={key} className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 capitalize mb-1">{key}</p>
              <p className="text-xl font-bold text-gray-800">{value}g</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Weekly Progress */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="health-card"
      >
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Weekly Progress</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Day</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Steps</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Calories</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Sleep</th>
              </tr>
            </thead>
            <tbody>
              {weeklyData.map((day, index) => (
                <motion.tr
                  key={day.day}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="border-b border-gray-100 hover:bg-gray-50"
                >
                  <td className="py-3 px-4 font-medium text-gray-800">{day.day}</td>
                  <td className="py-3 px-4 text-gray-600">{day.steps.toLocaleString()}</td>
                  <td className="py-3 px-4 text-gray-600">{day.calories}</td>
                  <td className="py-3 px-4 text-gray-600">{day.sleep}h</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Device Integration */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="health-card bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200"
      >
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
            <Target className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">Wearable Device Integration</h3>
            <p className="text-gray-600">Connect your fitness tracker or smartwatch</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: 'Apple Watch', status: 'Connected', color: 'green' },
            { name: 'Fitbit', status: 'Available', color: 'blue' },
            { name: 'Garmin', status: 'Available', color: 'blue' }
          ].map((device, index) => (
            <div key={index} className="p-4 bg-white rounded-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <span className="font-medium text-gray-800">{device.name}</span>
                <span className={`text-sm px-2 py-1 rounded-full ${
                  device.color === 'green' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {device.status}
                </span>
              </div>
            </div>
          ))}
        </div>
        
        <button className="mt-4 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors">
          Connect New Device
        </button>
      </motion.div>
    </div>
  )
}

export default HealthTracker 