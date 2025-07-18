"use client"

import { useState, useEffect } from "react"

export function InterviewQuestions() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  const questions = [
    "Tell me about yourself and your background",
    "What are your greatest strengths and weaknesses?",
    "Why do you want to work for our company?",
    "Describe a challenging situation you overcame",
    "Where do you see yourself in 5 years?",
    "Why are you leaving your current position?",
    "What motivates you in your work?",
    "How do you handle stress and pressure?",
  ]

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setCurrentQuestion((prev) => (prev + 1) % questions.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [questions.length])

  return (
    <div
      className={`w-full max-w-4xl mx-auto transition-all duration-1000 delay-500 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="bg-slate-800/30 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <span className="text-gray-400 text-sm font-medium">Common Interview Questions</span>
        </div>

        <div className="relative h-16 flex items-center">
          <div className="text-white text-lg md:text-xl font-medium transition-all duration-500">
            <span className="inline-block animate-pulse mr-2">💬</span>
            {questions[currentQuestion]}
          </div>
        </div>

        {/* Progress indicators */}
        <div className="flex space-x-1 mt-4">
          {questions.map((_, index) => (
            <div
              key={index}
              className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                index === currentQuestion ? "bg-blue-500" : "bg-slate-600"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
