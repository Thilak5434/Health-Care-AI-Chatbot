import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Activity, Heart, Brain, TrendingUp, AlertTriangle, CheckCircle, Info } from 'lucide-react'
import backendService from '../services/backendService'

const PredictiveAnalytics = () => {
  const [healthData, setHealthData] = useState({
    age: '',
    bmi: '',
    blood_pressure: '',
    glucose: '',
    insulin: '',
    family_history: 0,
    physical_activity: 3,
    smoking: 0
  })
  const [prediction, setPrediction] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState('en')

  const handleInputChange = (field, value) => {
    setHealthData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handlePredict = async () => {
    setIsLoading(true)
    try {
      const result = await backendService.predictDiabetesRisk(healthData)
      setPrediction(result)
    } catch (error) {
      console.error('Prediction failed:', error)
      setPrediction({
        risk: 'error',
        message: 'Failed to get prediction. Please try again.'
      })
    } finally {
      setIsLoading(false)
    }
  }

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'low': return 'text-green-600 bg-green-50'
      case 'medium': return 'text-yellow-600 bg-yellow-50'
      case 'high': return 'text-red-600 bg-red-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getRiskIcon = (risk) => {
    switch (risk) {
      case 'low': return <CheckCircle className="w-6 h-6 text-green-600" />
      case 'medium': return <AlertTriangle className="w-6 h-6 text-yellow-600" />
      case 'high': return <AlertTriangle className="w-6 h-6 text-red-600" />
      default: return <Info className="w-6 h-6 text-gray-600" />
    }
  }

  const translations = {
    en: {
      title: 'Predictive Analytics',
      subtitle: 'AI-powered health risk assessment using Extra Trees Classifier',
      age: 'Age',
      bmi: 'BMI',
      bloodPressure: 'Blood Pressure (mmHg)',
      glucose: 'Glucose Level (mg/dL)',
      insulin: 'Insulin Level (μU/mL)',
      familyHistory: 'Family History of Diabetes',
      physicalActivity: 'Physical Activity Level (1-5)',
      smoking: 'Smoking Status',
      predict: 'Predict Risk',
      riskLevel: 'Risk Level',
      confidence: 'Confidence',
      recommendations: 'Recommendations',
      loading: 'Analyzing health data...',
      yes: 'Yes',
      no: 'No',
      low: 'Low Risk',
      medium: 'Medium Risk',
      high: 'High Risk'
    },
    te: {
      title: 'అంచనా విశ్లేషణ',
      subtitle: 'ఎక్స్ట్రా ట్రీస్ క్లాసిఫైయర్ ఉపయోగించి AI-పవర్డ్ ఆరోగ్య ప్రమాద అంచనా',
      age: 'వయస్సు',
      bmi: 'BMI',
      bloodPressure: 'రక్తపోటు (mmHg)',
      glucose: 'గ్లూకోజ్ స్థాయి (mg/dL)',
      insulin: 'ఇన్సులిన్ స్థాయి (μU/mL)',
      familyHistory: 'మధుమేహం కుటుంబ చరిత్ర',
      physicalActivity: 'భౌతిక కార్యకలాప స్థాయి (1-5)',
      smoking: 'ధూమపాన స్థితి',
      predict: 'ప్రమాదాన్ని అంచనా వేయండి',
      riskLevel: 'ప్రమాద స్థాయి',
      confidence: 'విశ్వాసం',
      recommendations: 'సిఫార్సులు',
      loading: 'ఆరోగ్య డేటాను విశ్లేషిస్తోంది...',
      yes: 'అవును',
      no: 'లేదు',
      low: 'తక్కువ ప్రమాదం',
      medium: 'మధ్యస్థ ప్రమాదం',
      high: 'అధిక ప్రమాదం'
    },
    hi: {
      title: 'भविष्यवाणी विश्लेषण',
      subtitle: 'एक्स्ट्रा ट्रीज़ क्लासिफायर का उपयोग करके AI-संचालित स्वास्थ्य जोखिम मूल्यांकन',
      age: 'आयु',
      bmi: 'BMI',
      bloodPressure: 'रक्तचाप (mmHg)',
      glucose: 'ग्लूकोज स्तर (mg/dL)',
      insulin: 'इंसुलिन स्तर (μU/mL)',
      familyHistory: 'मधुमेह का पारिवारिक इतिहास',
      physicalActivity: 'शारीरिक गतिविधि स्तर (1-5)',
      smoking: 'धूम्रपान स्थिति',
      predict: 'जोखिम की भविष्यवाणी करें',
      riskLevel: 'जोखिम स्तर',
      confidence: 'विश्वास',
      recommendations: 'सिफारिशें',
      loading: 'स्वास्थ्य डेटा का विश्लेषण कर रहा है...',
      yes: 'हाँ',
      no: 'नहीं',
      low: 'कम जोखिम',
      medium: 'मध्यम जोखिम',
      high: 'उच्च जोखिम'
    },
    ta: {
      title: 'முன்கணிப்பு பகுப்பாய்வு',
      subtitle: 'எக்ஸ்ட்ரா ட்ரீஸ் கிளாசிஃபையர் பயன்படுத்தி AI-ஆல் இயக்கப்படும் சுகாதார ஆபத்து மதிப்பீடு',
      age: 'வயது',
      bmi: 'BMI',
      bloodPressure: 'இரத்த அழுத்தம் (mmHg)',
      glucose: 'குளுக்கோஸ் அளவு (mg/dL)',
      insulin: 'இன்சுலின் அளவு (μU/mL)',
      familyHistory: 'நீரிழிவு குடும்ப வரலாறு',
      physicalActivity: 'உடல் செயல்பாடு நிலை (1-5)',
      smoking: 'புகைபிடிப்பு நிலை',
      predict: 'ஆபத்தை கணிக்கவும்',
      riskLevel: 'ஆபத்து நிலை',
      confidence: 'நம்பிக்கை',
      recommendations: 'பரிந்துரைகள்',
      loading: 'சுகாதார தரவை பகுப்பாய்வு செய்கிறது...',
      yes: 'ஆம்',
      no: 'இல்லை',
      low: 'குறைந்த ஆபத்து',
      medium: 'நடுத்தர ஆபத்து',
      high: 'அதிக ஆபத்து'
    }
  }

  const t = translations[selectedLanguage] || translations.en

  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="health-card"
      >
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{t.title}</h1>
            <p className="text-gray-600">{t.subtitle}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Form */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-lg font-semibold mb-4">Health Data Input</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t.age}
                </label>
                <input
                  type="number"
                  value={healthData.age}
                  onChange={(e) => handleInputChange('age', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="30"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t.bmi}
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={healthData.bmi}
                  onChange={(e) => handleInputChange('bmi', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="25.0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t.bloodPressure}
                </label>
                <input
                  type="number"
                  value={healthData.blood_pressure}
                  onChange={(e) => handleInputChange('blood_pressure', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="120"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t.glucose}
                </label>
                <input
                  type="number"
                  value={healthData.glucose}
                  onChange={(e) => handleInputChange('glucose', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t.insulin}
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={healthData.insulin}
                  onChange={(e) => handleInputChange('insulin', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="5.0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t.familyHistory}
                </label>
                <select
                  value={healthData.family_history}
                  onChange={(e) => handleInputChange('family_history', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value={0}>{t.no}</option>
                  <option value={1}>{t.yes}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t.physicalActivity}
                </label>
                <select
                  value={healthData.physical_activity}
                  onChange={(e) => handleInputChange('physical_activity', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value={1}>1 - Very Low</option>
                  <option value={2}>2 - Low</option>
                  <option value={3}>3 - Moderate</option>
                  <option value={4}>4 - High</option>
                  <option value={5}>5 - Very High</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t.smoking}
                </label>
                <select
                  value={healthData.smoking}
                  onChange={(e) => handleInputChange('smoking', parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value={0}>{t.no}</option>
                  <option value={1}>{t.yes}</option>
                </select>
              </div>

              <button
                onClick={handlePredict}
                disabled={isLoading}
                className="w-full bg-primary-500 text-white py-3 px-4 rounded-lg hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? t.loading : t.predict}
              </button>
            </div>
          </div>

          {/* Results */}
          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h2 className="text-lg font-semibold mb-4">Prediction Results</h2>
            
            {prediction ? (
              <div className="space-y-4">
                <div className={`p-4 rounded-lg border ${getRiskColor(prediction.risk)}`}>
                  <div className="flex items-center space-x-3">
                    {getRiskIcon(prediction.risk)}
                    <div>
                      <h3 className="font-semibold">{t.riskLevel}</h3>
                      <p className="text-lg font-bold">
                        {prediction.risk === 'low' ? t.low :
                         prediction.risk === 'medium' ? t.medium :
                         prediction.risk === 'high' ? t.high : 'Unknown'}
                      </p>
                    </div>
                  </div>
                </div>

                {prediction.confidence && (
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-gray-700 mb-2">{t.confidence}</h4>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${prediction.confidence * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {(prediction.confidence * 100).toFixed(1)}%
                    </p>
                  </div>
                )}

                {prediction.recommendations && prediction.recommendations.length > 0 && (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium text-blue-700 mb-2">{t.recommendations}</h4>
                    <ul className="space-y-2">
                      {prediction.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-blue-700">{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {prediction.message && (
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <p className="text-sm text-yellow-700">{prediction.message}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Info className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p>Enter your health data and click "Predict Risk" to get started.</p>
              </div>
            )}
          </div>
        </div>

        {/* Model Information */}
        <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold mb-3">About the Model</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-purple-600" />
              <span><strong>Algorithm:</strong> Extra Trees Classifier</span>
            </div>
            <div className="flex items-center space-x-2">
              <Heart className="w-5 h-5 text-pink-600" />
              <span><strong>Features:</strong> 8 Health Parameters</span>
            </div>
            <div className="flex items-center space-x-2">
              <Brain className="w-5 h-5 text-blue-600" />
              <span><strong>Accuracy:</strong> Enhanced with AI</span>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-3">
            This predictive model uses machine learning to assess diabetes risk based on health parameters. 
            It's designed to provide early warning and personalized recommendations for preventive healthcare.
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default PredictiveAnalytics
