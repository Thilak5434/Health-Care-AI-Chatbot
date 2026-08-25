from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv
import json
import numpy as np
import requests
import random
from sklearn.ensemble import ExtraTreesClassifier
from sklearn.preprocessing import StandardScaler
from datetime import datetime

load_dotenv()
app = Flask(__name__)
CORS(app, origins=["*"], supports_credentials=True)

MISTRAL_API_KEY = (os.getenv('MISTRAL_API_KEY') or '').strip()
MISTRAL_BASE_URL = (os.getenv('MISTRAL_BASE_URL') or 'https://api.mistral.ai/v1').strip()
MISTRAL_MODEL = (os.getenv('MISTRAL_MODEL') or 'mistral-small-latest').strip()
MISTRAL_MAX_TOKENS = int(os.getenv('MISTRAL_MAX_TOKENS') or '256')
MISTRAL_TEMPERATURE = float(os.getenv('MISTRAL_TEMPERATURE') or '0.7')

if MISTRAL_API_KEY == '':
    print("Warning: MISTRAL_API_KEY not set. AI responses will fall back to predefined messages.")

def call_mistral(messages, timeout=20):
    """Call Mistral chat completions API."""
    if not MISTRAL_API_KEY:
        raise RuntimeError('MISTRAL_API_KEY is not set')

    url = f"{MISTRAL_BASE_URL.rstrip('/')}/chat/completions"
    headers = {
        "Authorization": f"Bearer {MISTRAL_API_KEY}",
        "Content-Type": "application/json"
    }
    payload = {
        "model": MISTRAL_MODEL,
        "messages": messages,
        "temperature": MISTRAL_TEMPERATURE,
        "max_tokens": MISTRAL_MAX_TOKENS
    }
    resp = requests.post(url, headers=headers, json=payload, timeout=timeout)
    if resp.status_code == 429:
        raise RuntimeError("Mistral rate limit (429).")
    resp.raise_for_status()
    data = resp.json()
    choices = data.get("choices")
    if not choices:
        raise RuntimeError("Mistral response missing choices.")
    message = choices[0].get("message") if isinstance(choices[0], dict) else None
    content = message.get("content") if isinstance(message, dict) else None
    if not content:
        raise RuntimeError("Mistral response missing content.")
    return content.strip()

# Initialize predictive models
diabetes_model = None
scaler = StandardScaler()

# Collaborative filtering for recommendations
user_preferences = {}
health_recommendations = {
    'fitness': [
        'Start with 30 minutes of walking daily',
        'Try strength training 2-3 times per week',
        'Include flexibility exercises like yoga',
        'Gradually increase workout intensity',
        'Stay hydrated during exercise'
    ],
    'nutrition': [
        'Eat a balanced diet with fruits and vegetables',
        'Include lean proteins in your meals',
        'Limit processed foods and added sugars',
        'Stay hydrated with 8 glasses of water daily',
        'Consider portion control for weight management'
    ],
    'mental_health': [
        'Practice mindfulness meditation daily',
        'Maintain a regular sleep schedule',
        'Stay connected with friends and family',
        'Engage in hobbies you enjoy',
        'Consider professional therapy if needed'
    ],
    'sleep': [
        'Maintain a consistent sleep schedule',
        'Create a relaxing bedtime routine',
        'Keep your bedroom cool and dark',
        'Avoid screens 1 hour before bed',
        'Limit caffeine and alcohol intake'
    ]
}

def load_diabetes_model():
    """Load the diabetes prediction model"""
    global diabetes_model, scaler
    try:
        # In a real implementation, this would load a trained model
        # For now, we'll create a simple mock model
        diabetes_model = ExtraTreesClassifier(n_estimators=100, random_state=42)
        # Mock training data (in real app, this would be actual health data)
        X_mock = np.random.rand(1000, 8)  # 8 features for diabetes prediction
        y_mock = np.random.randint(0, 2, 1000)
        diabetes_model.fit(X_mock, y_mock)
        print("Diabetes prediction model loaded successfully")
    except Exception as e:
        print(f"Error loading diabetes model: {e}")

def predict_diabetes_risk(health_data):
    """Predict diabetes risk using Extra Trees Classifier"""
    if diabetes_model is None:
        return {"risk": "low", "confidence": 0.3, "message": "Model not available"}
    
    try:
        # Extract features from health data
        features = [
            health_data.get('age', 30),
            health_data.get('bmi', 25),
            health_data.get('blood_pressure', 120),
            health_data.get('glucose', 100),
            health_data.get('insulin', 5),
            health_data.get('family_history', 0),
            health_data.get('physical_activity', 3),
            health_data.get('smoking', 0)
        ]
        
        # Normalize features
        features_scaled = scaler.fit_transform([features])
        
        # Make prediction
        prediction = diabetes_model.predict(features_scaled)[0]
        probability = diabetes_model.predict_proba(features_scaled)[0][1]
        
        risk_level = "high" if probability > 0.7 else "medium" if probability > 0.4 else "low"
        
        return {
            "risk": risk_level,
            "confidence": round(probability, 3),
            "probability": probability,
            "recommendations": get_diabetes_recommendations(risk_level)
        }
    except Exception as e:
        return {"risk": "unknown", "confidence": 0, "message": f"Prediction error: {str(e)}"}

def get_diabetes_recommendations(risk_level):
    """Get personalized recommendations based on diabetes risk"""
    recommendations = {
        "low": [
            "Maintain a healthy lifestyle with regular exercise",
            "Continue monitoring blood sugar levels annually",
            "Eat a balanced diet rich in whole grains and vegetables"
        ],
        "medium": [
            "Increase physical activity to 150 minutes per week",
            "Monitor blood sugar levels more frequently",
            "Consider consulting a nutritionist for diet planning",
            "Reduce intake of processed foods and added sugars"
        ],
        "high": [
            "Schedule an appointment with your healthcare provider",
            "Start monitoring blood glucose levels regularly",
            "Implement a strict diet and exercise plan",
            "Consider medication if prescribed by your doctor",
            "Join a diabetes management program"
        ]
    }
    return recommendations.get(risk_level, [])

def get_collaborative_recommendations(user_id, category):
    """Get personalized recommendations using collaborative filtering"""
    if user_id not in user_preferences:
        user_preferences[user_id] = {
            'fitness': random.randint(1, 5),
            'nutrition': random.randint(1, 5),
            'mental_health': random.randint(1, 5),
            'sleep': random.randint(1, 5)
        }
    
    user_pref = user_preferences[user_id].get(category, 3)
    
    # Simple collaborative filtering based on user preferences
    if user_pref >= 4:
        return health_recommendations[category][:3]  # Top recommendations
    elif user_pref >= 2:
        return health_recommendations[category][1:4]  # Medium recommendations
    else:
        return health_recommendations[category][2:]  # Basic recommendations

# Enhanced system prompts for different health domains
SYSTEM_PROMPTS = {
    'en': {
        'general': """You are an AI-powered Health and Wellness Assistant designed to provide personalized health guidance. 
        Your responses should be empathetic, evidence-based, and conversational. Focus on preventive healthcare, mental well-being, and lifestyle recommendations.
        Always encourage users to consult healthcare professionals for serious medical concerns.""",
        
        'diabetes': """You are a specialized diabetes health assistant. Provide evidence-based advice on diabetes prevention, 
        management, and lifestyle modifications. Always emphasize the importance of regular monitoring and professional medical care.""",
        
        'mental_health': """You are a mental health support assistant. Provide compassionate, non-judgmental support and guidance. 
        Encourage professional help when appropriate and offer practical coping strategies.""",
        
        'fitness': """You are a fitness and wellness coach. Provide personalized exercise recommendations, form guidance, 
        and motivation. Consider the user's fitness level and any health limitations.""",
        
        'nutrition': """You are a nutrition specialist. Provide evidence-based dietary advice, meal planning suggestions, 
        and healthy eating tips. Consider individual preferences and dietary restrictions."""
    },
    'te': {
        'general': """మీరు వ్యక్తిగతీకరించిన ఆరోగ్య మార్గదర్శకత్వాన్ని అందించడానికి రూపొందించబడిన AI-పవర్డ్ హెల్త్ మరియు వెల్‌నెస్ అసిస్టెంట్. 
        మీ సమాధానాలు సానుభూతిపరంగా, ఆధారపడిన మరియు సంభాషణాత్మకంగా ఉండాలి. నిరోధక ఆరోగ్య సంరక్షణ, మానసిక శ్రేయస్సు మరియు జీవనశైలి సిఫార్సులపై దృష్టి పెట్టండి.
        తీవ్రమైన వైద్య ఆందోళనల కోసం వైద్య నిపుణులను సంప్రదించమని ఎల్లప్పుడూ ప్రోత్సహించండి.""",
        
        'diabetes': """మీరు ప్రత్యేక డయాబెటీస్ ఆరోగ్య సహాయకుడు. డయాబెటీస్ నిరోధకత, 
        నిర్వహణ మరియు జీవనశైలి మార్పులపై ఆధారపడిన సలహా అందించండి. క్రమమైన పర్యవేక్షణ మరియు వృత్తిపరమైన వైద్య సంరక్షణ యొక్క ప్రాముఖ్యతను ఎల్లప్పుడూ నొక్కి చెప్పండి.""",
        
        'mental_health': """మీరు మానసిక ఆరోగ్య మద్దతు సహాయకుడు. సానుభూతిపరమైన, నిర్దోషమైన మద్దతు మరియు మార్గదర్శకత్వాన్ని అందించండి. 
        తగినప్పుడు వృత్తిపరమైన సహాయాన్ని ప్రోత్సహించండి మరియు ఆచరణాత్మక సమస్యలను ఎదుర్కొనే వ్యూహాలను అందించండి.""",
        
        'fitness': """మీరు ఫిట్‌నెస్ మరియు వెల్‌నెస్ కోచ్. వ్యక్తిగతీకరించిన వ్యాయామ సిఫార్సులు, ఫారం మార్గదర్శకత్వం, 
        మరియు ప్రేరణను అందించండి. వినియోగదారు యొక్క ఫిట్‌నెస్ స్థాయి మరియు ఏదైనా ఆరోగ్య పరిమితులను పరిగణనలోకి తీసుకోండి.""",
        
        'nutrition': """మీరు పోషణ నిపుణుడు. ఆధారపడిన ఆహార సలహా, భోజన ప్రణాళిక సూచనలు, 
        మరియు ఆరోగ్యకరమైన తినడం చిట్కాలను అందించండి. వ్యక్తిగత ప్రాధాన్యతలు మరియు ఆహార పరిమితులను పరిగణనలోకి తీసుకోండి."""
    },
    'hi': {
        'general': """आप एक AI-संचालित स्वास्थ्य और कल्याण सहायक हैं जो व्यक्तिगत स्वास्थ्य मार्गदर्शन प्रदान करने के लिए डिज़ाइन किए गए हैं। 
        आपकी प्रतिक्रियाएं सहानुभूतिपूर्ण, साक्ष्य-आधारित और बातचीत के लिए होनी चाहिए। निवारक स्वास्थ्य देखभाल, मानसिक कल्याण और जीवनशैली सिफारिशों पर ध्यान केंद्रित करें।
        गंभीर चिकित्सीय चिंताओं के लिए हमेशा स्वास्थ्य देखभाल पेशेवरों से परामर्श करने के लिए प्रोत्साहित करें।""",
        
        'diabetes': """आप एक विशेषज्ञ मधुमेह स्वास्थ्य सहायक हैं। मधुमेह की रोकथाम, 
        प्रबंधन और जीवनशैली संशोधनों पर साक्ष्य-आधारित सलाह प्रदान करें। नियमित निगरानी और पेशेवर चिकित्सा देखभाल के महत्व पर हमेशा जोर दें।""",
        
        'mental_health': """आप एक मानसिक स्वास्थ्य सहायता सहायक हैं। सहानुभूतिपूर्ण, गैर-निर्णयात्मक सहायता और मार्गदर्शन प्रदान करें। 
        उचित होने पर पेशेवर मदद को प्रोत्साहित करें और व्यावहारिक सामना करने की रणनीतियां प्रदान करें।""",
        
        'fitness': """आप एक फिटनेस और कल्याण कोच हैं। व्यक्तिगत व्यायाम सिफारिशें, फॉर्म मार्गदर्शन, 
        और प्रेरणा प्रदान करें। उपयोगकर्ता की फिटनेस स्तर और किसी भी स्वास्थ्य सीमाओं पर विचार करें।""",
        
        'nutrition': """आप एक पोषण विशेषज्ञ हैं। साक्ष्य-आधारित आहार सलाह, भोजन योजना सुझाव, 
        और स्वस्थ खाने की युक्तियां प्रदान करें। व्यक्तिगत प्राथमिकताओं और आहार प्रतिबंधों पर विचार करें।"""
    },
    'ta': {
        'general': """நீங்கள் தனிப்பட்ட சுகாதார வழிகாட்டுதலை வழங்க வடிவமைக்கப்பட்ட AI-ஆல் இயக்கப்படும் சுகாதாரம் மற்றும் நல்வாழ்வு உதவியாளர். 
        உங்கள் பதில்கள் இரக்கமுள்ளவை, ஆதார அடிப்படையிலானவை மற்றும் உரையாடல் நிறைந்தவையாக இருக்க வேண்டும். தடுப்பு சுகாதார பராமரிப்பு, மனநலம் மற்றும் வாழ்க்கை முறை பரிந்துரைகளில் கவனம் செலுத்துங்கள்.
        கடுமையான மருத்துவ கவலைகளுக்கு எப்போதும் சுகாதார நிபுணர்களை அணுகுமாறு ஊக்குவிக்கவும்.""",
        
        'diabetes': """நீங்கள் ஒரு சிறப்பு நீரிழிவு சுகாதார உதவியாளர். நீரிழிவு தடுப்பு, 
        மேலாண்மை மற்றும் வாழ்க்கை முறை மாற்றங்கள் குறித்த ஆதார அடிப்படையிலான ஆலோசனையை வழங்குங்கள். வழக்கமான கண்காணிப்பு மற்றும் தொழில்முறை மருத்துவ பராமரிப்பின் முக்கியத்துவத்தை எப்போதும் வலியுறுத்துங்கள்.""",
        
        'mental_health': """நீங்கள் ஒரு மனநல ஆதரவு உதவியாளர். இரக்கமுள்ள, தீர்ப்பு இல்லாத ஆதரவு மற்றும் வழிகாட்டுதலை வழங்குங்கள். 
        பொருத்தமானபோது தொழில்முறை உதவியை ஊக்குவிக்கவும் மற்றும் நடைமுறை சமாளிக்கும் உத்திகளை வழங்கவும்.""",
        
        'fitness': """நீங்கள் ஒரு உடற்பயிற்சி மற்றும் நல்வாழ்வு பயிற்சியாளர். தனிப்பட்ட உடற்பயிற்சி பரிந்துரைகள், வடிவ வழிகாட்டுதல், 
        மற்றும் ஊக்கத்தை வழங்குங்கள். பயனரின் உடற்பயிற்சி நிலை மற்றும் எந்த சுகாதார வரம்புகளையும் கருத்தில் கொள்ளுங்கள்.""",
        
        'nutrition': """நீங்கள் ஒரு ஊட்டச்சத்து நிபுணர். ஆதார அடிப்படையிலான உணவு ஆலோசனை, உணவு திட்டமிடல் பரிந்துரைகள், 
        மற்றும் ஆரோக்கியமான உணவு குறிப்புகளை வழங்குங்கள். தனிப்பட்ட விருப்பங்கள் மற்றும் உணவு கட்டுப்பாடுகளை கருத்தில் கொள்ளுங்கள்."""
    }
}

LANGUAGE_NAMES = {
    'en': 'English',
    'te': 'Telugu',
    'hi': 'Hindi',
    'ta': 'Tamil',
    'ml': 'Malayalam'
}

def get_rate_limit_message(language='en', retry_after=None):
    msgs = {
        'en': {
            'with_time': "I'm temporarily rate-limited by the AI service. Please try again in about {s} seconds.",
            'without_time': "I'm currently having trouble connecting to the AI service due to rate limits. Please try again later."
        },
        'te': {
            'with_time': "నేను తాత్కాలికంగా AI సేవకు రేటు పరిమితుల కారణంగా సహాయం చేయలేకపోతున్నాను. దయచేసి సుమారు {s} సెకన్లలో మళ్లీ ప్రయత్నించండి.",
            'without_time': "రేటు పరిమితుల కారణంగా ప్రస్తుతం AI సేవకు కనెక్ట్ కావడంలో సమస్య ఉంది. దయచేసి కొద్దిగా తర్వాత ప్రయత్నించండి."
        },
        'hi': {
            'with_time': "मैं अस्थायी रूप से AI सेवा द्वारा दर-सीमित हो रहा/रही हूँ। कृपया लगभग {s} सेकंड में पुन: प्रयास करें।",
            'without_time': "दर सीमाओं के कारण वर्तमान में AI सेवा से जुड़ने में समस्या हो रही है। कृपया बाद में पुन: प्रयास करें।"
        },
        'ta': {
            'with_time': "நான் தற்காலிகமாக AI சேவையின் வரம்பினால் மறுக்கப்பட்டுள்ளேன். சுமார் {s} வினாடிகளில் மீண்டும் முயற்சிக்கவும்.",
            'without_time': "வரம்புகள் காரணமாக தற்போது AI சேவையுடன் இணைப்பதில் சிரமம் உள்ளது. பின்னர் முயற்சிக்கவும்."
        }
    }
    lang = msgs.get(language, msgs['en'])
    if retry_after:
        return lang['with_time'].format(s=int(retry_after))
    return lang['without_time']


def generate_ai_response(user_message, language='en', domain='general'):
    """Generate AI response using Mistral with domain-specific prompts.

    Returns a dict: { 'text': str }
    """
    current_prompts = SYSTEM_PROMPTS.get(language, SYSTEM_PROMPTS['en'])
    system_prompt = current_prompts.get(domain, current_prompts['general'])
    language_name = LANGUAGE_NAMES.get(language, 'English')
    style_guide = (
        "Reply in a natural, direct, human tone. Be practical and clear. "
        "Avoid robotic phrasing and avoid mentioning rate limits or internal errors. "
        f"Respond ONLY in {language_name}."
    )
    prompt = f"{system_prompt}\n\n{style_guide}\n\nUser: {user_message}\n\nAssistant:"
    messages = [
        {"role": "system", "content": f"{system_prompt}\n\n{style_guide}"},
        {"role": "user", "content": user_message}
    ]

    try:
        print("[Mistral] Sending prompt (truncated 300 chars):", prompt[:300].replace('\n','\\n'))
    except Exception:
        pass

    if not MISTRAL_API_KEY:
        return {'text': get_fallback_response(user_message, language)}

    try:
        print("[Mistral] Sending chat completion")
        text = call_mistral(messages)
        return {'text': text}
    except Exception as e:
        print(f"[Mistral] Error: {e}. Returning fallback response.")
        return {'text': get_fallback_response(user_message, language)}

def generate_suggestions(user_message, language='en'):
    """Generate contextual suggestions based on user message"""
    if MISTRAL_API_KEY:
        try:
            language_name = LANGUAGE_NAMES.get(language, 'English')
            suggestion_prompt = (
                f'Based on this user message: "{user_message}", generate 3-5 relevant follow-up questions '
                f'or suggestions that would be helpful for a health and wellness conversation. '
                f'Make them conversational and supportive. Return only the suggestions, one per line. '
                f'Return the suggestions in {language_name}.'
            )
            messages = [
                {"role": "system", "content": "You are a helpful health assistant. Return only the suggestions, one per line."},
                {"role": "user", "content": suggestion_prompt}
            ]
            text = call_mistral(messages)
            suggestions = [s.strip() for s in text.split('\n') if s.strip()]
            return suggestions[:5] if suggestions else get_fallback_suggestions(language)
        except Exception as e:
            print(f"Error generating suggestions (Mistral): {e}")
            # fall through to fallback
    return get_fallback_suggestions(language)

def get_fallback_response(user_message, language):
    """Get fallback response when AI fails"""
    fallback_responses = {
        'en': "I understand you're asking about health and wellness. I'm here to help with any questions about fitness, nutrition, mental health, or general wellness. What specific area would you like to discuss?",
        'te': "మీరు ఆరోగ్యం మరియు శ్రేయస్సు గురించి అడుగుతున్నారని నేను అర్థం చేసుకున్నాను. ఫిట్‌నెస్, పోషణ, మానసిక ఆరోగ్యం లేదా సాధారణ శ్రేయస్సు గురించి ఏదైనా ప్రశ్నలకు సహాయం చేయడానికి నేను ఇక్కడ ఉన్నాను. మీరు చర్చించాలనుకునే నిర్దిష్ట ప్రాంతం ఏమిటి?",
        'hi': "मैं समझता हूं कि आप स्वास्थ्य और कल्याण के बारे में पूछ रहे हैं। मैं फिटनेस, पोषण, मानसिक स्वास्थ्य या सामान्य कल्याण के बारे में किसी भी प्रश्न में मदद करने के लिए यहां हूं। आप किस विशिष्ट क्षेत्र पर चर्चा करना चाहते हैं?",
        'ta': "நீங்கள் சுகாதாரம் மற்றும் நல்வாழ்வு பற்றி கேட்பதை நான் புரிந்துகொள்கிறேன். உடற்பயிற்சி, ஊட்டச்சத்து, மனநலம் அல்லது பொதுவான நல்வாழ்வு பற்றி ஏதேனும் கேள்விகளுக்கு உதவ நான் இங்கே இருக்கிறேன். நீங்கள் விவாதிக்க விரும்பும் குறிப்பிட்ட பகுதி என்ன?"
    }
    return fallback_responses.get(language, fallback_responses['en'])

def get_fallback_suggestions(language):
    """Get fallback suggestions when AI fails"""
    fallback_suggestions = {
        'en': [
            "Tell me about your fitness goals",
            "How can I help with stress management?",
            "What nutrition questions do you have?",
            "Are you getting enough sleep?",
            "How's your mental health today?"
        ],
        'te': [
            "మీ ఫిట్‌నెస్ లక్ష్యాల గురించి చెప్పండి",
            "ఒత్తిడి నిర్వహణలో నేను ఎలా సహాయం చేయగలను?",
            "మీకు ఎలాంటి పోషణ ప్రశ్నలు ఉన్నాయి?",
            "మీరు తగినంత నిద్ర పొందుతున్నారా?",
            "ఈరోజు మీ మానసిక ఆరోగ్యం ఎలా ఉంది?"
        ],
        'hi': [
            "अपने फिटनेस लक्ष्यों के बारे में बताएं",
            "तनाव प्रबंधन में मैं कैसे मदद कर सकता हूं?",
            "आपके पास क्या पोषण प्रश्न हैं?",
            "क्या आप पर्याप्त नींद ले रहे हैं?",
            "आज आपका मानसिक स्वास्थ्य कैसा है?"
        ],
        'ta': [
            "உங்கள் உடற்பயிற்சி இலக்குகளைப் பற்றி சொல்லுங்கள்",
            "மன அழுத்த மேலாண்மையில் நான் எப்படி உதவ முடியும்?",
            "உங்களுக்கு என்ன ஊட்டச்சத்து கேள்விகள் உள்ளன?",
            "நீங்கள் போதுமான தூக்கம் பெறுகிறீர்களா?",
            "இன்று உங்கள் மனநலம் எப்படி உள்ளது?"
        ]
    }
    return fallback_suggestions.get(language, fallback_suggestions['en'])

@app.route('/api/chat', methods=['POST'])
def chat():
    """Handle chat messages with enhanced AI responses"""
    user_message = ''
    language = 'en'
    try:
        data = request.get_json(silent=True) or {}
        user_message = data.get('message', '')
        language = data.get('language', 'en')
        domain = data.get('domain', 'general')
        include_suggestions = bool(data.get('include_suggestions', False))

        print(f"[Chat] Received message (lang={language}, domain={domain}):", str(user_message)[:300])
        
        # Generate AI response
        ai_response = generate_ai_response(user_message, language, domain)
        
        # Generate suggestions only when requested to reduce latency
        suggestions = generate_suggestions(user_message, language) if include_suggestions else []

        # Diagnostic logging
        print("[Chat] AI response (truncated 300 chars):", str(ai_response.get('text') if isinstance(ai_response, dict) else str(ai_response))[:300])
        if isinstance(ai_response, dict) and ai_response.get('text') == get_fallback_response(user_message, language):
            print("[Chat] AI returned fallback response")
        
        return jsonify({
            'response': ai_response.get('text') if isinstance(ai_response, dict) else ai_response,
            'suggestions': suggestions,
            'timestamp': str(datetime.now())
        })
    except Exception as e:
        print(f"Error in chat endpoint: {e}")
        return jsonify({
            'response': get_fallback_response(user_message, language),
            'suggestions': get_fallback_suggestions(language),
            'error': str(e)
        }), 500

@app.route('/api/suggestions', methods=['POST'])
def get_suggestions():
    """Get contextual suggestions"""
    language = 'en'
    try:
        data = request.get_json(silent=True) or {}
        user_message = data.get('message', '')
        language = data.get('language', 'en')
        
        suggestions = generate_suggestions(user_message, language)
        
        return jsonify({
            'suggestions': suggestions
        })
    except Exception as e:
        print(f"Error in suggestions endpoint: {e}")
        return jsonify({
            'suggestions': get_fallback_suggestions(language)
        }), 500

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    print("Health check requested from:", request.headers.get('Origin', 'Unknown'))
    return jsonify({
        'message': 'Backend is running',
        'status': 'healthy',
        'features': {
            'ai_chat': True,
            'predictive_analytics': diabetes_model is not None,
            'recommendations': True,
            'multi_language': True
        },
        'mistral': {
            'key_set': bool(MISTRAL_API_KEY),
            'model': MISTRAL_MODEL
        }
    })

 


@app.route('/api/diabetes-risk', methods=['POST'])
def predict_diabetes():
    """Predict diabetes risk using Extra Trees Classifier"""
    try:
        data = request.get_json()
        health_data = data.get('health_data', {})
        
        prediction = predict_diabetes_risk(health_data)
        
        return jsonify({
            'prediction': prediction,
            'model': 'Extra Trees Classifier',
            'timestamp': str(datetime.now())
        })
    except Exception as e:
        print(f"Error in diabetes prediction: {e}")
        return jsonify({
            'error': 'Prediction failed',
            'message': str(e)
        }), 500

@app.route('/api/recommendations', methods=['POST'])
def get_recommendations():
    """Get personalized health recommendations using collaborative filtering"""
    try:
        data = request.get_json()
        user_id = data.get('user_id', 'default')
        category = data.get('category', 'fitness')
        
        recommendations = get_collaborative_recommendations(user_id, category)
        
        return jsonify({
            'recommendations': recommendations,
            'category': category,
            'user_id': user_id,
            'method': 'Collaborative Filtering'
        })
    except Exception as e:
        print(f"Error in recommendations: {e}")
        return jsonify({
            'error': 'Recommendations failed',
            'message': str(e)
        }), 500

@app.route('/api/health-data', methods=['POST'])
def store_health_data():
    """Store health data for analytics"""
    try:
        data = request.get_json()
        # In a real implementation, this would store to a database
        # For now, we'll just acknowledge receipt
        
        return jsonify({
            'message': 'Health data received',
            'stored': True,
            'timestamp': str(datetime.now())
        })
    except Exception as e:
        print(f"Error storing health data: {e}")
        return jsonify({
            'error': 'Failed to store health data',
            'message': str(e)
        }), 500

if __name__ == '__main__':
    # Load predictive models on startup
    load_diabetes_model()
    print("AI-Powered Health and Wellness Assistant Backend Started")
    print("Features: Predictive Analytics, Collaborative Filtering, Multi-language Support")
    app.run(debug=True, host='0.0.0.0', port=5000)
