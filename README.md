# AI-Powered Health and Wellness Assistant

A comprehensive AI-driven health and wellness platform that provides personalized health guidance, predictive analytics, and mental health support. Built with React frontend and Python Flask backend, featuring advanced machine learning capabilities.

## 🎯 Project Overview

This AI-powered health assistant addresses the critical need for accessible and scalable healthcare solutions by providing:

- **Early Detection & Prevention**: AI-based diagnostics for health risks (diabetes, hypertension)
- **Personalized Wellness**: Tailored fitness, nutrition, and mental health advice
- **Mental Health Support**: 24/7 conversational AI with empathetic interactions
- **Predictive Analytics**: Machine learning models for health risk assessment
- **Multi-language Support**: Accessible to diverse populations globally

## 🚀 Key Features

### Core Features
- **AI Chatbot**: Conversational health assistant with voice input/output
- **Predictive Analytics**: Diabetes risk prediction using Extra Trees Classifier
- **Health Tracking**: Comprehensive fitness and wellness monitoring
- **Mental Health Support**: Mood tracking and wellness assessment
- **Symptom Checker**: AI-powered symptom analysis and guidance
- **Multi-language Support**: 12 languages including English, Spanish, French, German, Italian, Portuguese, Hindi, Telugu, Tamil, Chinese, Japanese, Korean

### Advanced AI Features
- **Collaborative Filtering**: Personalized recommendations based on user preferences
- **Domain-Specific AI**: Specialized responses for different health domains
- **Real-time Analytics**: Health data processing and trend analysis
- **Voice Integration**: Speech recognition and synthesis for hands-free interaction

## 🛠 Technology Stack

### Frontend
- **React 18** with Vite for fast development
- **Tailwind CSS** for modern, responsive styling
- **Framer Motion** for smooth animations
- **React Router** for navigation
- **Chart.js & React Chartjs 2** for data visualization
- **Lucide React** for beautiful icons
- **Web Speech API** for voice input/output

### Backend
- **Python Flask** with RESTful APIs
- **DeepSeek AI** for intelligent responses
- **Scikit-learn** for machine learning models
- **NumPy** for numerical computations
- **Flask-CORS** for cross-origin requests

### AI/ML Features
- **Extra Trees Classifier** for diabetes risk prediction
- **Collaborative Filtering** for personalized recommendations
- **Natural Language Processing** for conversational AI
- **Predictive Analytics** for health risk assessment

## 📋 Prerequisites

- Node.js 16 or higher
- Python 3.8 or higher
- npm or yarn package manager

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-health-chatbot
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   npm run install:backend
   ```

4. **Start the development servers**
   ```bash
   npm run dev:full
   ```

This will start both the React frontend (http://localhost:3000) and Python backend (http://localhost:5000) concurrently.

## 📖 Available Scripts

- `npm run dev` - Start frontend development server
- `npm run dev:backend` - Start Python backend server
- `npm run dev:full` - Start both frontend and backend concurrently
- `npm run build` - Build frontend for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run install:backend` - Install Python dependencies

## 🏗 Application Structure

```
ai-health-chatbot/
├── src/
│   ├── components/          # Reusable UI components
│   ├── pages/              # Main application pages
│   │   ├── Dashboard.jsx
│   │   ├── Chatbot.jsx
│   │   ├── HealthTracker.jsx
│   │   ├── MentalHealth.jsx
│   │   ├── SymptomChecker.jsx
│   │   ├── PredictiveAnalytics.jsx
│   │   └── Settings.jsx
│   ├── services/           # API and external services
│   │   ├── backendService.js
│   │   └── geminiService.js
│   └── index.css           # Global styles
├── backend/
│   ├── app.py              # Main Flask application
│   ├── config.py           # Configuration settings
│   ├── run.py              # Application entry point
│   ├── requirements.txt    # Python dependencies
│   └── README.md          # Backend documentation
├── public/                 # Static assets
└── package.json           # Frontend dependencies and scripts
```

## 🎯 Core Features Implementation

### 1. Predictive Analytics
- **Diabetes Risk Prediction**: Uses Extra Trees Classifier with 8 health parameters
- **Real-time Analysis**: Processes health data for immediate risk assessment
- **Personalized Recommendations**: Provides tailored advice based on risk level

### 2. AI Chatbot
- **Multi-domain Support**: Specialized responses for fitness, nutrition, mental health
- **Voice Integration**: Speech recognition and synthesis in 12 languages
- **Contextual Suggestions**: AI-generated follow-up questions and recommendations

### 3. Collaborative Filtering
- **Personalized Recommendations**: Based on user preferences and behavior
- **Health Categories**: Fitness, nutrition, mental health, sleep
- **Adaptive Learning**: Improves recommendations over time

### 4. Health Tracking
- **Comprehensive Monitoring**: Fitness metrics, nutrition, sleep, wearable integration
- **Data Visualization**: Charts and graphs for health trends
- **Goal Setting**: Personalized health objectives and progress tracking

## 🌐 Multi-language Support

The application supports 12 languages with full localization:
- **English** (en)
- **Spanish** (es)
- **French** (fr)
- **German** (de)
- **Italian** (it)
- **Portuguese** (pt)
- **Hindi** (hi)
- **Telugu** (te)
- **Tamil** (ta)
- **Chinese** (zh)
- **Japanese** (ja)
- **Korean** (ko)

## 🔧 API Endpoints

### Chat & AI
- `POST /api/chat` - Generate AI responses with domain-specific prompts
- `POST /api/suggestions` - Get contextual follow-up suggestions

### Predictive Analytics
- `POST /api/diabetes-risk` - Predict diabetes risk using Extra Trees Classifier
- `POST /api/recommendations` - Get personalized recommendations using collaborative filtering
- `POST /api/health-data` - Store health data for analytics

### System
- `GET /api/health` - Backend health check with feature status

## 🎨 UI/UX Features

- **Modern Design**: Clean, intuitive interface with health-focused color scheme
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile
- **Smooth Animations**: Framer Motion for engaging user interactions
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support
- **Dark/Light Mode**: Adaptive theming based on system preferences

## 🔒 Security & Privacy

- **Data Encryption**: Secure transmission of health data
- **Privacy Compliance**: HIPAA/GDPR considerations for health data
- **API Security**: CORS protection and input validation
- **User Consent**: Transparent data collection and usage policies

## 🚀 Deployment

### Frontend Deployment
```bash
npm run build
# Deploy the dist/ folder to your hosting service
```

### Backend Deployment
```bash
cd backend
pip install -r requirements.txt
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **DeepSeek AI** for intelligent conversational capabilities
- **Scikit-learn** for machine learning models
- **React & Vite** for fast frontend development
- **Tailwind CSS** for beautiful, responsive design
- **Framer Motion** for smooth animations

## 📞 Support

For support and questions, please open an issue in the GitHub repository or contact the development team.

---

**Built with ❤️ for better health and wellness** 
