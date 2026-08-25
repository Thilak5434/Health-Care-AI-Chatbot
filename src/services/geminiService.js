// Read client-side Gemini key from Vite env (VITE_GEMINI_API_KEY). DO NOT commit secrets to the repo.
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || ''
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent'

class GeminiService {
  constructor() {
    this.apiKey = GEMINI_API_KEY
    this.apiUrl = GEMINI_API_URL
    if (!this.apiKey) {
      console.warn('VITE_GEMINI_API_KEY not set in client; Gemini requests will be routed to the backend /api/chat endpoint.')
    }
  }

  async generateResponse(userMessage, language = 'en') {
    try {
      // Create a health-focused prompt based on the language
      const languagePrompts = {
        en: "You are a friendly, empathetic AI health assistant. Provide helpful, conversational health and wellness advice. Be supportive, informative, and encouraging. Keep responses concise but comprehensive. Always remind users to consult healthcare professionals for serious medical concerns.",
        te: "మీరు స్నేహపూర్వక, సానుభూతి గల AI ఆరోగ్య సహాయకుడు. సహాయకరమైన, సంభాషణాత్మక ఆరోగ్య మరియు శ్రేయస్సు సలహాలను అందించండి. మద్దతు ఇవ్వండి, సమాచారం ఇవ్వండి మరియు ప్రోత్సహించండి. సమాధానాలను సంక్షిప్తంగా కానీ సమగ్రంగా ఉంచండి. తీవ్రమైన వైద్య ఆందోళనల కోసం ఎల్లప్పుడూ వినియోగదారులను ఆరోగ్య సంరక్షణ నిపుణులను సంప్రదించమని గుర్తు చేయండి.",
        hi: "आप एक मित्रवत, सहानुभूतिशील AI स्वास्थ्य सहायक हैं। सहायक, बातचीत के स्वास्थ्य और कल्याण सलाह प्रदान करें। सहायक, जानकारीपूर्ण और प्रोत्साहन दें। प्रतिक्रियाओं को संक्षिप्त लेकिन व्यापक रखें। गंभीर चिकित्सा चिंताओं के लिए हमेशा उपयोगकर्ताओं को स्वास्थ्य देखभाल पेशेवरों से परामर्श लेने की याद दिलाएं।",
        ta: "நீங்கள் நட்பு மிக்க, பச்சாதாபமுள்ள AI சுகாதார உதவியாளர். உதவிகரமான, உரையாடல் சுகாதார மற்றும் நல்வாழ்வு ஆலோசனைகளை வழங்குங்கள். ஆதரவு, தகவல் மற்றும் ஊக்கமளிக்கவும். பதில்களை சுருக்கமாக ஆனால் விரிவாக வைக்கவும். தீவிரமான மருத்துவ கவலைகளுக்கு எப்போதும் பயனர்களை சுகாதார பராமரிப்பு நிபுணர்களை அணுகுமாறு நினைவூட்டுங்கள்."
      }

      const systemPrompt = languagePrompts[language] || languagePrompts.en
      
      const prompt = `${systemPrompt}

User message: ${userMessage}

Please respond in ${language === 'en' ? 'English' : language === 'te' ? 'Telugu' : language === 'hi' ? 'Hindi' : language === 'ta' ? 'Tamil' : 'English'} in a conversational, friendly tone.`

      // If a client-side Gemini API key is not available, proxy the request to the backend
      if (!this.apiKey) {
        console.log('No client key — routing AI request to backend /api/chat')
        const backendResp = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: userMessage, language })
        })
        if (!backendResp.ok) throw new Error(`Backend /api/chat failed: ${backendResp.status}`)
        const backendData = await backendResp.json()
        return backendData.response || ''
      }

      const response = await fetch(`${this.apiUrl}?key=${this.apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt
                }
              ]
            }
          ]
        })
      })

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`)
      }

      const data = await response.json()
      
      if (data.candidates && data.candidates[0] && data.candidates[0].content) {
        return data.candidates[0].content.parts[0].text
      } else {
        throw new Error('Invalid response format from Gemini API')
      }

    } catch (error) {
      console.error('Gemini API Error:', error)
      
      // Fallback responses based on language
      const fallbackResponses = {
        en: "I'm having trouble connecting to my AI service right now. I'm here to help with health and wellness questions though! What would you like to know about?",
        te: "నేను ప్రస్తుతం నా AI సేవకు కనెక్ట్ చేయడంలో ఇబ్బంది పడుతున్నాను. నేను ఆరోగ్యం మరియు శ్రేయస్సు ప్రశ్నలతో సహాయం చేయడానికి ఇక్కడ ఉన్నాను! మీరు దేని గురించి తెలుసుకోవాలనుకుంటున్నారు?",
        hi: "मुझे अभी अपनी AI सेवा से कनेक्ट करने में परेशानी हो रही है। मैं स्वास्थ्य और कल्याण प्रश्नों में मदद करने के लिए यहां हूं! आप क्या जानना चाहते हैं?",
        ta: "நான் தற்போது எனது AI சேவையுடன் இணைப்பதில் சிக்கல் அடைகிறேன். நான் சுகாதாரம் மற்றும் நல்வாழ்வு கேள்விகளில் உதவ இங்கே இருக்கிறேன்! நீங்கள் எதைப் பற்றி அறிய விரும்புகிறீர்கள்?"
      }
      
      return fallbackResponses[language] || fallbackResponses.en
    }
  }

  // Generate suggestions based on the user's message
  async generateSuggestions(userMessage, language = 'en') {
    try {
      const suggestionPrompts = {
        en: `Based on this health question: "${userMessage}", suggest 3-4 relevant follow-up questions or topics that would be helpful. Return only the suggestions, one per line, without numbering.`,
        te: `ఈ ఆరోగ్య ప్రశ్న ఆధారంగా: "${userMessage}", సహాయకరమైన 3-4 సంబంధిత తదుపరి ప్రశ్నలు లేదా అంశాలను సూచించండి. సూచనలను మాత్రమే తిరిగి ఇవ్వండి, ఒక్కొక్కటి ఒక పంక్తికి, నంబరింగ్ లేకుండా.`,
        hi: `इस स्वास्थ्य प्रश्न के आधार पर: "${userMessage}", 3-4 प्रासंगिक अनुवर्ती प्रश्न या विषय सुझाएं जो सहायक होंगे। केवल सुझाव वापस करें, एक पंक्ति में एक, बिना नंबरिंग के।`,
        ta: `இந்த சுகாதார கேள்வியின் அடிப்படையில்: "${userMessage}", உதவியாக இருக்கும் 3-4 தொடர்புடைய தொடர் கேள்விகள் அல்லது தலைப்புகளை பரிந்துரைக்கவும். பரிந்துரைகளை மட்டும் திருப்பி கொடுங்கள், ஒரு வரிக்கு ஒன்று, எண்ணிடுதல் இல்லாமல்.`
      }

      const prompt = suggestionPrompts[language] || suggestionPrompts.en

      const response = await fetch(`${this.apiUrl}?key=${this.apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt
                }
              ]
            }
          ]
        })
      })

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`)
      }

      const data = await response.json()
      
      if (data.candidates && data.candidates[0] && data.candidates[0].content) {
        const suggestions = data.candidates[0].content.parts[0].text
          .split('\n')
          .filter(s => s.trim())
          .slice(0, 4)
        return suggestions
      } else {
        throw new Error('Invalid response format from Gemini API')
      }

    } catch (error) {
      console.error('Gemini Suggestions Error:', error)
      
      // Fallback suggestions
      const fallbackSuggestions = {
        en: ['Tell me more about your symptoms', 'How long have you been experiencing this?', 'What triggers this issue?', 'Have you tried any treatments?'],
        te: ['మీ లక్షణాల గురించి మరింత చెప్పండి', 'మీరు దీన్ని ఎంత కాలం అనుభవిస్తున్నారు?', 'ఈ సమస్యకు కారణం ఏమిటి?', 'మీరు ఏదైనా చికిత్సలను ప్రయత్నించారా?'],
        hi: ['अपने लक्षणों के बारे में और बताएं', 'आप इसे कब से अनुभव कर रहे हैं?', 'इस समस्या का कारण क्या है?', 'क्या आपने कोई उपचार आज़माया है?'],
        ta: ['உங்கள் அறிகுறிகளைப் பற்றி மேலும் சொல்லுங்கள்', 'இதை நீங்கள் எவ்வளவு காலமாக அனுபவிக்கிறீர்கள்?', 'இந்த பிரச்சினைக்கு என்ன காரணம்?', 'நீங்கள் ஏதேனும் சிகிச்சைகளை முயற்சித்துள்ளீர்களா?']
      }
      
      return fallbackSuggestions[language] || fallbackSuggestions.en
    }
  }
}

export default new GeminiService()
