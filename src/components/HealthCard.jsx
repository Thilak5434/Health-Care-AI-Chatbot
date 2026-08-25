import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

const HealthCard = ({ title, value, target, icon: Icon, color, trend }) => {
  const getProgressPercentage = () => {
    if (typeof value === 'string') return 0
    const numValue = parseFloat(value.toString().replace(/[^\d.]/g, ''))
    return Math.min((numValue / target) * 100, 100)
  }

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-500" />
      default:
        return <Minus className="w-4 h-4 text-gray-500" />
    }
  }

  const getProgressColor = () => {
    const percentage = getProgressPercentage()
    if (percentage >= 80) return 'bg-green-500'
    if (percentage >= 60) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="health-card"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-10 h-10 bg-gradient-to-r ${color} rounded-lg flex items-center justify-center`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        {getTrendIcon()}
      </div>
      
      <h3 className="text-sm font-medium text-gray-600 mb-1">
        {title}
      </h3>
      
      <p className="text-2xl font-bold text-gray-800 mb-2">
        {value}
      </p>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Target: {target}</span>
          <span className="text-gray-800 font-medium">
            {getProgressPercentage().toFixed(0)}%
          </span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-300 ${getProgressColor()}`}
            style={{ width: `${getProgressPercentage()}%` }}
          />
        </div>
      </div>
    </motion.div>
  )
}

export default HealthCard 