"use client"

import { useEffect, useRef, useState } from "react"
import { Star, TrendingUp } from "lucide-react"

export function FeedbackSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [progress, setProgress] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Animate progress to 78%
          setTimeout(() => {
            setProgress(78)
          }, 500)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const feedbackItems = [
    {
      text: "Excellent eye contact and confident posture throughout",
      type: "strength",
      icon: Star,
    },
    {
      text: "Consider adding specific metrics to strengthen your examples",
      type: "improvement",
      icon: TrendingUp,
    },
  ]

  return (
    <section ref={sectionRef} className="min-h-screen flex items-center justify-center px-6 py-20">
      <div
        className={`max-w-7xl mx-auto transition-all duration-1000 delay-200 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center bg-gradient-to-r from-emerald-600/20 to-teal-600/20 backdrop-blur-sm border border-emerald-500/30 rounded-full px-6 py-3 mb-8">
              <TrendingUp className="w-5 h-5 text-emerald-400 mr-2" />
              <span className="text-emerald-300 font-medium">Real-Time Analysis</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
              Get actionable feedback
              <br />
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                after every answer
              </span>
            </h2>

            <p className="text-xl text-gray-300 leading-relaxed">
              Our AI Avatar analyzes your responses, body language, and delivery to provide specific, actionable
              insights that help you improve with every practice session.
            </p>
          </div>

          <div className="space-y-8">
            {/* Enhanced Progress Circle */}
            <div
              className={`relative w-56 h-56 mx-auto transition-all duration-1000 delay-500 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-full blur-xl"></div>
              <svg className="w-full h-full transform -rotate-90 relative z-10" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="6"
                  fill="transparent"
                  className="text-slate-700"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="url(#gradient)"
                  strokeWidth="6"
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 40}`}
                  strokeDashoffset={`${2 * Math.PI * 40 * (1 - progress / 100)}`}
                  className="transition-all duration-2000 ease-out"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#14b8a6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  {progress}%
                </span>
                <span className="text-gray-400 text-sm font-medium">Confidence Score</span>
              </div>
            </div>

            {/* Enhanced Feedback Items */}
            <div className="space-y-4">
              {feedbackItems.map((feedback, index) => (
                <div
                  key={feedback.text}
                  className={`group relative bg-gradient-to-r ${
                    feedback.type === "strength"
                      ? "from-emerald-600/20 to-green-600/20"
                      : "from-blue-600/20 to-indigo-600/20"
                  } backdrop-blur-sm border ${
                    feedback.type === "strength" ? "border-emerald-500/30" : "border-blue-500/30"
                  } rounded-2xl p-6 transition-all duration-700 hover:scale-105 ${
                    isVisible ? "opacity-100" : "opacity-0"
                  }`}
                  style={{ transitionDelay: `${800 + index * 200}ms` }}
                >
                  <div className="flex items-start space-x-4">
                    <div
                      className={`p-2 rounded-full ${
                        feedback.type === "strength" ? "bg-emerald-500/20" : "bg-blue-500/20"
                      }`}
                    >
                      <feedback.icon
                        className={`w-5 h-5 ${feedback.type === "strength" ? "text-emerald-400" : "text-blue-400"}`}
                      />
                    </div>
                    <p className="text-gray-200 text-lg leading-relaxed flex-1">"{feedback.text}"</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
