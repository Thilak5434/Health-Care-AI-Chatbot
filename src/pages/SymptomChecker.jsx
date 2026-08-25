import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Stethoscope, 
  Search, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Thermometer,
  Heart,
  Brain,
  Activity,
  Eye,
  Ear,
  AlertCircle
} from 'lucide-react'

const SymptomChecker = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState([])
  const [analysis, setAnalysis] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const symptomCategories = [
    {
      category: 'General',
      symptoms: [
        { id: 'fever', name: 'Fever', icon: Thermometer, severity: 'medium' },
        { id: 'fatigue', name: 'Fatigue', icon: Activity, severity: 'low' },
        { id: 'headache', name: 'Headache', icon: Brain, severity: 'medium' },
        { id: 'nausea', name: 'Nausea', icon: AlertCircle, severity: 'medium' }
      ]
    },
    {
      category: 'Cardiovascular',
      symptoms: [
        { id: 'chest-pain', name: 'Chest Pain', icon: Heart, severity: 'high' },
        { id: 'palpitations', name: 'Heart Palpitations', icon: Heart, severity: 'medium' },
        { id: 'shortness-breath', name: 'Shortness of Breath', icon: Activity, severity: 'high' }
      ]
    },
    {
      category: 'Neurological',
      symptoms: [
        { id: 'dizziness', name: 'Dizziness', icon: Brain, severity: 'medium' },
        { id: 'confusion', name: 'Confusion', icon: Brain, severity: 'high' },
        { id: 'numbness', name: 'Numbness/Tingling', icon: Activity, severity: 'medium' }
      ]
    },
    {
      category: 'Sensory',
      symptoms: [
        { id: 'vision-problems', name: 'Vision Problems', icon: Eye, severity: 'medium' },
        { id: 'hearing-loss', name: 'Hearing Loss', icon: Ear, severity: 'medium' },
        { id: 'tinnitus', name: 'Ringing in Ears', icon: Ear, severity: 'low' }
      ]
    }
  ]

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'border-red-500 bg-red-50'
      case 'medium': return 'border-yellow-500 bg-yellow-50'
      case 'low': return 'border-green-500 bg-green-50'
      default: return 'border-gray-300 bg-gray-50'
    }
  }

  const getSeverityText = (severity) => {
    switch (severity) {
      case 'high': return 'High Priority'
      case 'medium': return 'Medium Priority'
      case 'low': return 'Low Priority'
      default: return 'Normal'
    }
  }

  const handleSymptomToggle = (symptomId) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptomId)
        ? prev.filter(id => id !== symptomId)
        : [...prev, symptomId]
    )
  }

  const analyzeSymptoms = () => {
    if (selectedSymptoms.length === 0) return

    setIsAnalyzing(true)
    
    // Simulate AI analysis
    setTimeout(() => {
      const analysisResult = generateAnalysis(selectedSymptoms)
      setAnalysis(analysisResult)
      setIsAnalyzing(false)
    }, 2000)
  }

  const generateAnalysis = (symptoms) => {
    const hasHighSeverity = symptoms.some(symptomId => {
      const symptom = symptomCategories.flatMap(cat => cat.symptoms).find(s => s.id === symptomId)
      return symptom?.severity === 'high'
    })

    const hasChestPain = symptoms.includes('chest-pain')
    const hasShortnessBreath = symptoms.includes('shortness-breath')
    const hasConfusion = symptoms.includes('confusion')

    if (hasChestPain || hasShortnessBreath || hasConfusion) {
      return {
        urgency: 'emergency',
        title: 'Seek Immediate Medical Attention',
        description: 'Your symptoms may indicate a serious medical condition that requires immediate evaluation.',
        recommendations: [
          'Call emergency services (911) immediately',
          'Do not drive yourself to the hospital',
          'Stay calm and try to remain still',
          'Have someone stay with you if possible'
        ],
        nextSteps: 'Emergency care required',
        severity: 'critical'
      }
    }

    if (hasHighSeverity) {
      return {
        urgency: 'urgent',
        title: 'Schedule Medical Evaluation',
        description: 'Your symptoms suggest you should see a healthcare provider within 24-48 hours.',
        recommendations: [
          'Contact your primary care physician',
          'Monitor your symptoms closely',
          'Rest and avoid strenuous activity',
          'Keep a symptom diary'
        ],
        nextSteps: 'Medical evaluation recommended',
        severity: 'high'
      }
    }

    return {
      urgency: 'routine',
      title: 'Monitor Your Symptoms',
      description: 'Your symptoms are generally mild and may resolve on their own. Continue monitoring.',
      recommendations: [
        'Rest and stay hydrated',
        'Monitor symptoms for 24-48 hours',
        'Contact healthcare provider if symptoms worsen',
        'Practice good self-care'
      ],
      nextSteps: 'Continue monitoring',
      severity: 'low'
    }
  }

  const getUrgencyIcon = (urgency) => {
    switch (urgency) {
      case 'emergency': return AlertTriangle
      case 'urgent': return Clock
      case 'routine': return CheckCircle
      default: return CheckCircle
    }
  }

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'emergency': return 'from-red-500 to-pink-500'
      case 'urgent': return 'from-orange-500 to-red-500'
      case 'routine': return 'from-green-500 to-emerald-500'
      default: return 'from-blue-500 to-cyan-500'
    }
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
          AI Symptom Checker
        </h1>
        <p className="text-gray-600">
          Select your symptoms for AI-powered health guidance and recommendations
        </p>
      </motion.div>

      {/* Symptom Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="health-card"
      >
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
            <Stethoscope className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Select Your Symptoms</h2>
            <p className="text-gray-600">Choose all symptoms that apply to you</p>
          </div>
        </div>

        <div className="space-y-6">
          {symptomCategories.map((category) => (
            <div key={category.category}>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">{category.category}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {category.symptoms.map((symptom) => {
                  const Icon = symptom.icon
                  const isSelected = selectedSymptoms.includes(symptom.id)
                  return (
                    <button
                      key={symptom.id}
                      onClick={() => handleSymptomToggle(symptom.id)}
                      className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                        isSelected
                          ? 'border-primary-500 bg-primary-50'
                          : getSeverityColor(symptom.severity)
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className="w-5 h-5 text-gray-600" />
                        <div className="flex-1">
                          <p className="font-medium text-gray-800">{symptom.name}</p>
                          <p className="text-xs text-gray-500">{getSeverityText(symptom.severity)}</p>
                        </div>
                        {isSelected && (
                          <CheckCircle className="w-5 h-5 text-primary-500" />
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          <button
            onClick={analyzeSymptoms}
            disabled={selectedSymptoms.length === 0 || isAnalyzing}
            className="px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
          >
            {isAnalyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                <span>Analyze Symptoms</span>
              </>
            )}
          </button>
        </div>
      </motion.div>

      {/* Analysis Results */}
      {analysis && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="health-card"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className={`w-10 h-10 bg-gradient-to-r ${getUrgencyColor(analysis.urgency)} rounded-lg flex items-center justify-center`}>
              {(() => {
                const Icon = getUrgencyIcon(analysis.urgency)
                return <Icon className="w-6 h-6 text-white" />
              })()}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-800">{analysis.title}</h2>
              <p className="text-gray-600">{analysis.description}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Recommendations:</h3>
              <ul className="space-y-2">
                {analysis.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-1">Next Steps:</h4>
              <p className="text-blue-700">{analysis.nextSteps}</p>
            </div>

            {analysis.urgency === 'emergency' && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  <h4 className="font-semibold text-red-800">Emergency Warning</h4>
                </div>
                <p className="text-red-700 text-sm">
                  These symptoms require immediate medical attention. Do not delay seeking care.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Disclaimer */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="health-card bg-yellow-50 border border-yellow-200"
      >
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-6 h-6 text-yellow-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-yellow-800 mb-2">Important Disclaimer</h3>
            <p className="text-yellow-700 text-sm">
              This AI symptom checker is for informational purposes only and should not replace 
              professional medical advice. Always consult with a qualified healthcare provider for 
              proper diagnosis and treatment. In case of emergency, call 911 immediately.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default SymptomChecker 