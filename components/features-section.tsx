"use client"

import { useEffect, useRef, useState } from "react"
import { CheckCircle, Sparkles } from "lucide-react"

export function FeaturesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const features = [
    "AI-powered questions tailored to your role",
    "Real-time behavioral analysis and feedback",
    "Industry-specific interview simulations",
    "Confidence scoring with detailed insights",
    "Record, replay, and improve your performance",
  ]

  return (
    <section ref={sectionRef} className="min-h-screen flex items-center justify-center px-6 py-20">
      <div
        className={`max-w-5xl mx-auto text-center transition-all duration-1000 delay-200 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="mb-16">
          <div className="inline-flex items-center bg-gradient-to-r from-green-600/20 to-emerald-600/20 backdrop-blur-sm border border-green-500/30 rounded-full px-6 py-3 mb-8">
            <Sparkles className="w-5 h-5 text-green-400 mr-2" />
            <span className="text-green-300 font-medium">Powered by Advanced AI</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
            Everything you need to
            <br />
            <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              ace your interview
            </span>
          </h2>
        </div>

        <div className="space-y-6">
          {features.map((feature, index) => (
            <div
              key={feature}
              className={`group flex items-center justify-center space-x-4 text-xl md:text-2xl text-white transition-all duration-700 hover:scale-105 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDelay: `${300 + index * 150}ms` }}
            >
              <div className="relative">
                <CheckCircle className="w-8 h-8 text-green-400 flex-shrink-0 group-hover:text-green-300 transition-colors" />
                <div className="absolute inset-0 bg-green-400/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <span className="font-medium group-hover:text-green-100 transition-colors">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
