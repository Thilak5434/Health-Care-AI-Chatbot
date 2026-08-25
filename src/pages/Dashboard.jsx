import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Heart, 
  Activity, 
  Brain, 
  Stethoscope, 
  MessageCircle,
  TrendingUp,
  TrendingDown,
  Clock,
  Target,
  Award,
  AlertCircle
} from 'lucide-react'
import HealthCard from '../components/HealthCard'
import WellnessChart from '../components/WellnessChart'

const Dashboard = () => {
  const [healthData, setHealthData] = useState({
    steps: 8420,
    heartRate: 72,
    sleepHours: 7.5,
    waterIntake: 6,
    mood: 'good',
    stressLevel: 'medium'
  })

  const [quickActions] = useState([
    {
      title: 'Mental Health Check',
      description: 'Take a quick wellness assessment',
      icon: Brain,
      color: 'from-purple-500 to-pink-500',
      path: '/mental-health'
    },
    {
      title: 'Symptom Checker',
      description: 'Check your symptoms and get guidance',
      icon: Stethoscope,
      color: 'from-blue-500 to-cyan-500',
      path: '/symptom-checker'
    },
    {
      title: 'AI Health Chat',
      description: 'Talk to your AI health assistant',
      icon: MessageCircle,
      color: 'from-green-500 to-emerald-500',
      path: '/chatbot'
    },
    {
      title: 'Health Tracker',
      description: 'Monitor your fitness and wellness',
      icon: Activity,
      color: 'from-orange-500 to-red-500',
      path: '/health-tracker'
    }
  ])

  const [insights] = useState([
    {
      type: 'positive',
      title: 'Great Sleep Quality',
      description: 'Your sleep pattern has improved by 15% this week',
      icon: TrendingUp,
      color: 'text-green-600'
    },
    {
      type: 'warning',
      title: 'Low Water Intake',
      description: 'You\'ve only had 6 glasses today. Aim for 8-10 glasses',
      icon: AlertCircle,
      color: 'text-orange-600'
    },
    {
      type: 'positive',
      title: 'Active Lifestyle',
      description: 'You\'re on track to reach your daily step goal',
      icon: Target,
      color: 'text-blue-600'
    }
  ])

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome to HealthAI Assistant
        </h1>
        <p className="text-gray-600">
          Your AI-powered companion for health and wellbeing
        </p>
      </motion.div>

      {/* Health Overview Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <HealthCard
          title="Steps Today"
          value={healthData.steps.toLocaleString()}
          target={10000}
          icon={Activity}
          color="from-green-500 to-emerald-500"
          trend="up"
        />
        <HealthCard
          title="Heart Rate"
          value={`${healthData.heartRate} bpm`}
          target={60}
          icon={Heart}
          color="from-red-500 to-pink-500"
          trend="stable"
        />
        <HealthCard
          title="Sleep Hours"
          value={`${healthData.sleepHours}h`}
          target={8}
          icon={Clock}
          color="from-blue-500 to-cyan-500"
          trend="up"
        />
        <HealthCard
          title="Water Intake"
          value={`${healthData.waterIntake} glasses`}
          target={8}
          icon={Target}
          color="from-cyan-500 to-blue-500"
          trend="down"
        />
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {quickActions.map((action, index) => {
          const Icon = action.icon
          return (
            <Link
              key={index}
              to={action.path}
              className="health-card group hover:scale-105 transition-transform duration-200"
            >
              <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {action.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {action.description}
              </p>
            </Link>
          )
        })}
      </motion.div>

      {/* Wellness Chart and Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {/* Wellness Chart */}
        <div className="health-card">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Weekly Wellness Overview
          </h3>
          <WellnessChart />
        </div>

        {/* Insights */}
        <div className="health-card">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            AI Insights
          </h3>
          <div className="space-y-4">
            {insights.map((insight, index) => {
              const Icon = insight.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50"
                >
                  <Icon className={`w-5 h-5 mt-0.5 ${insight.color}`} />
                  <div>
                    <h4 className="font-medium text-gray-800">
                      {insight.title}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {insight.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Dashboard 