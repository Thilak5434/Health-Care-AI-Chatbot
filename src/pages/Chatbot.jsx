import React, { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import BackendService from '../services/backendService'

const Chatbot = () => {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [language, setLanguage] = useState('en')
  const [isLoading, setIsLoading] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [isListening, setIsListening] = useState(false)
  const [speechSupported, setSpeechSupported] = useState(true)
  const [statusText, setStatusText] = useState('')
  const [voiceError, setVoiceError] = useState('')
  const [micPermission, setMicPermission] = useState('unknown')

  const recognitionRef = useRef(null)
  const transcriptRef = useRef('')
  const scrollRef = useRef(null)
  const languageRef = useRef(language)
  const STORAGE_KEY = 'healthai.chat.history'
  const STORAGE_LANG_KEY = 'healthai.chat.language'

  const languages = useMemo(
    () => [
      { code: 'en', label: 'English', speech: 'en-IN' },
      { code: 'te', label: 'Telugu', speech: 'te-IN' },
      { code: 'hi', label: 'Hindi', speech: 'hi-IN' },
      { code: 'ta', label: 'Tamil', speech: 'ta-IN' },
      { code: 'ml', label: 'Malayalam', speech: 'ml-IN' }
    ],
    []
  )

  useEffect(() => {
    const storedLanguage = localStorage.getItem(STORAGE_LANG_KEY)
    if (storedLanguage) {
      setLanguage(storedLanguage)
    }
    const storedMessages = localStorage.getItem(STORAGE_KEY)
    if (storedMessages) {
      try {
        const parsed = JSON.parse(storedMessages)
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed)
          return
        }
      } catch (error) {
        // Ignore malformed stored chat history
      }
    }
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text: 'Hi! I can help with wellness, symptoms, fitness, nutrition, and mental health questions. How can I help today?'
      }
    ])
  }, [])

  useEffect(() => {
    languageRef.current = language
    localStorage.setItem(STORAGE_LANG_KEY, language)
  }, [language])

  useEffect(() => {
    if (messages.length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
    }
  }, [messages])

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      setSpeechSupported(false)
      setVoiceError('Voice input is not supported in this browser. Try Chrome or Edge.')
      return
    }

    const recognition = new SpeechRecognition()
    recognition.continuous = false
    recognition.interimResults = true
    recognition.lang = languages.find((lang) => lang.code === language)?.speech || 'en-IN'

    recognition.onresult = (event) => {
      let finalText = ''
      let interimText = ''
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const transcript = event.results[i][0]?.transcript || ''
        if (event.results[i].isFinal) {
          finalText += transcript
        } else {
          interimText += transcript
        }
      }
      const nextText = `${finalText}${interimText}`.trim()
      transcriptRef.current = nextText
      if (nextText) {
        setInput(nextText)
      }
    }

    recognition.onstart = () => {
      setIsListening(true)
      setStatusText('Listening... speak now.')
    }

    recognition.onend = () => {
      setIsListening(false)
      setStatusText('')
      if (!transcriptRef.current) {
        setVoiceError('No speech detected. Try again and speak closer to the mic.')
      }
    }

    recognition.onnomatch = () => {
      setVoiceError('Sorry, I could not recognize that. Please try again.')
    }

    recognition.onerror = (event) => {
      setIsListening(false)
      setStatusText('')
      setVoiceError(`Voice input error: ${event.error || 'unknown error'}`)
    }

    recognitionRef.current = recognition

    return () => {
      recognition.stop()
      recognitionRef.current = null
    }
  }, [language, languages])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, suggestions, isLoading])

  const speakText = (text) => {
    if (!voiceEnabled || !window.speechSynthesis) return
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = languages.find((lang) => lang.code === language)?.speech || 'en-IN'
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  }

  const handleSend = async (overrideText) => {
    const activeLanguage = languageRef.current
    const messageText = (overrideText ?? input).trim()
    if (!messageText || isLoading) return

    setInput('')
    setSuggestions([])
    setStatusText('')

    const userMessage = {
      id: `${Date.now()}-user`,
      role: 'user',
      text: messageText
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)

    try {
      const response = await BackendService.generateAIResponse(messageText, activeLanguage, 'general')
      const assistantText = response?.content || 'I was unable to generate a response.'
      const assistantMessage = {
        id: `${Date.now()}-assistant`,
        role: 'assistant',
        text: assistantText
      }
      setMessages((prev) => [...prev, assistantMessage])
      BackendService.getSuggestions(messageText, activeLanguage)
        .then((nextSuggestions) => {
          if (Array.isArray(nextSuggestions)) {
            setSuggestions(nextSuggestions)
          }
        })
        .catch(() => {
          // Suggestions are optional; ignore failures
        })
      speakText(assistantText)
      if (activeLanguage === 'ml') {
        setStatusText('Malayalam responses are currently provided in English.')
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-error`,
          role: 'assistant',
          text: 'Sorry, I ran into a problem connecting to the AI service. Please try again.'
        }
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      handleSend()
    }
  }

  const requestMicPermission = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error('Microphone access is not available in this browser.')
    }
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    stream.getTracks().forEach((track) => track.stop())
  }

  useEffect(() => {
    const checkPermission = async () => {
      if (!navigator.permissions?.query) return
      try {
        const status = await navigator.permissions.query({ name: 'microphone' })
        setMicPermission(status.state)
        status.onchange = () => setMicPermission(status.state)
      } catch (error) {
        // Ignore permission API errors
      }
    }
    checkPermission()
  }, [])

  const toggleListening = async () => {
    if (!recognitionRef.current || !speechSupported) return
    if (isListening) {
      recognitionRef.current.stop()
    } else {
      setVoiceError('')
      setStatusText('')
      try {
        if (!window.isSecureContext && window.location.hostname !== 'localhost') {
          throw new Error('Voice input requires HTTPS or localhost.')
        }
        await requestMicPermission()
        transcriptRef.current = ''
        recognitionRef.current.lang = languages.find((lang) => lang.code === languageRef.current)?.speech || 'en-IN'
        recognitionRef.current.start()
      } catch (error) {
        setVoiceError(error?.message || 'Unable to access microphone.')
      }
    }
  }

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text: 'Hi! I can help with wellness, symptoms, fitness, nutrition, and mental health questions. How can I help today?'
      }
    ])
    setSuggestions([])
    setStatusText('')
  }

  return (
    <div className="max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="health-card"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">HealthAI Assistant</h1>
            <p className="text-gray-600">Chat with voice input and multi-language support.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="text-sm font-medium text-gray-700">
              Language
            </label>
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              className="rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={voiceEnabled}
                onChange={(event) => setVoiceEnabled(event.target.checked)}
              />
              Voice replies
            </label>
            <button
              type="button"
              onClick={handleClearChat}
              className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50"
            >
              Clear chat
            </button>
          </div>
        </div>

        {statusText && (
          <div className="mb-3 rounded-lg bg-blue-50 px-4 py-2 text-sm text-blue-700">
            {statusText}
          </div>
        )}
        {voiceError && (
          <div className="mb-3 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">
            {voiceError}
          </div>
        )}
        {micPermission !== 'unknown' && (
          <div className="mb-3 text-xs text-gray-500">
            Microphone permission: {micPermission}
          </div>
        )}

        <div
          ref={scrollRef}
          className="h-[420px] overflow-y-auto rounded-xl border border-gray-100 bg-gray-50 p-4"
        >
          {messages.map((message) => (
            <div
              key={message.id}
              className={`chat-message ${message.role === 'user' ? 'user-message' : 'bot-message'}`}
            >
              {message.text}
            </div>
          ))}
          {isLoading && (
            <div className="chat-message bot-message">Thinking…</div>
          )}
        </div>

        {suggestions.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => handleSend(suggestion)}
                className="rounded-full border border-blue-200 bg-white px-3 py-1 text-sm text-blue-700 hover:bg-blue-50"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}

        <div className="mt-5 flex flex-col gap-3">
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message…"
            rows={3}
            className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => handleSend()}
              disabled={isLoading || !input.trim()}
              className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
            >
              Send
            </button>
            <button
              type="button"
              onClick={toggleListening}
              disabled={!speechSupported}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                isListening ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {isListening ? 'Stop voice' : 'Voice input'}
            </button>
            {!speechSupported && (
              <span className="text-xs text-gray-500">Voice input not supported in this browser.</span>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Chatbot
