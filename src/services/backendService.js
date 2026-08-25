const BACKEND_URL = (import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000').replace(/\/$/, '')

class BackendService {
  async sendMessage(message, language = 'en', domain = 'general', includeSuggestions = false) {
    try {
      const response = await fetch(`${BACKEND_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          language,
          domain,
          include_suggestions: includeSuggestions
        }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error('Error sending message:', error)
      throw error
    }
  }

  async getSuggestions(message, language = 'en') {
    try {
      const response = await fetch(`${BACKEND_URL}/api/suggestions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          language
        }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      return data.suggestions
    } catch (error) {
      console.error('Error getting suggestions:', error)
      throw error
    }
  }

  async checkHealth() {
    try {
      console.log('Checking backend health at:', `${BACKEND_URL}/api/health`)
      const response = await fetch(`${BACKEND_URL}/api/health`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        mode: 'cors'
      })
      
      console.log('Health check response status:', response.status)
      console.log('Health check response headers:', response.headers)
      
      if (!response.ok) {
        console.error('Health check failed with status:', response.status)
        return false
      }
      
      const data = await response.json()
      console.log('Health check response data:', data)
      return data.status === 'healthy'
    } catch (error) {
      console.error('Health check failed with error:', error)
      console.error('Error details:', error.message)
      return false
    }
  }

  async generateAIResponse(userMessage, language = 'en', domain = 'general') {
    try {
      const data = await this.sendMessage(userMessage, language, domain, false)
      return {
        content: data.response
      }
    } catch (error) {
      console.error('Error generating AI response:', error)
      throw error
    }
  }

  async predictDiabetesRisk(healthData) {
    try {
      const response = await fetch(`${BACKEND_URL}/api/diabetes-risk`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          health_data: healthData
        }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      return data.prediction
    } catch (error) {
      console.error('Error predicting diabetes risk:', error)
      throw error
    }
  }

  async getPersonalizedRecommendations(userId, category) {
    try {
      const response = await fetch(`${BACKEND_URL}/api/recommendations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: userId,
          category: category
        }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      return data.recommendations
    } catch (error) {
      console.error('Error getting recommendations:', error)
      throw error
    }
  }

  async storeHealthData(healthData) {
    try {
      const response = await fetch(`${BACKEND_URL}/api/health-data`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(healthData),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error('Error storing health data:', error)
      throw error
    }
  }
}

export default new BackendService()
