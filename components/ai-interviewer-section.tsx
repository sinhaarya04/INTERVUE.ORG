"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Bot, Video, Brain, MessageSquare, ArrowRight, Sparkles } from "lucide-react"

export function AIInterviewerSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeFeature, setActiveFeature] = useState(0)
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

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 4)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const features = [
    {
      icon: Bot,
      title: "AI-Powered Interviewer",
      description: "Advanced AI that adapts questions based on your responses and industry",
      color: "from-blue-500 to-cyan-500",
      bgColor: "from-blue-500/20 to-cyan-500/20",
    },
    {
      icon: Video,
      title: "Real-Time Analysis",
      description: "Analyzes your facial expressions, tone, and body language in real-time",
      color: "from-purple-500 to-pink-500",
      bgColor: "from-purple-500/20 to-pink-500/20",
    },
    {
      icon: Brain,
      title: "Intelligent Feedback",
      description: "Provides detailed insights on communication skills and areas for improvement",
      color: "from-green-500 to-emerald-500",
      bgColor: "from-green-500/20 to-emerald-500/20",
    },
    {
      icon: MessageSquare,
      title: "Natural Conversation",
      description: "Engages in natural, flowing conversations just like a human interviewer",
      color: "from-orange-500 to-red-500",
      bgColor: "from-orange-500/20 to-red-500/20",
    },
  ]

  return (
    <section ref={sectionRef} className="min-h-screen flex items-center justify-center px-6 py-20">
      <div
        className={`max-w-6xl mx-auto text-center transition-all duration-1000 delay-200 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="mb-16">
          <div className="inline-flex items-center bg-gradient-to-r from-indigo-600/20 to-purple-600/20 backdrop-blur-sm border border-indigo-500/30 rounded-full px-6 py-3 mb-8">
            <Sparkles className="w-5 h-5 text-indigo-400 mr-2" />
            <span className="text-indigo-300 font-medium">Powered by Advanced AI</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight">
            Meet your
            <br />
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              AI Virtual Interviewer
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-12">
            Experience realistic interview scenarios with our advanced AI that understands context, adapts to your
            responses, and provides human-like interaction.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group relative bg-gradient-to-r ${feature.bgColor} backdrop-blur-sm border ${
                activeFeature === index ? "border-white/30 scale-105" : "border-slate-700/50"
              } rounded-3xl p-8 transition-all duration-700 hover:scale-105 cursor-pointer ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDelay: `${400 + index * 150}ms` }}
              onClick={() => setActiveFeature(index)}
            >
              <div className="absolute inset-0 bg-slate-800/40 backdrop-blur-sm rounded-3xl"></div>
              <div className="relative z-10 text-center">
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${feature.color} shadow-lg mb-6`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed text-lg">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={`transition-all duration-1000 delay-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}>
          <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 shadow-2xl hover:shadow-indigo-500/25 hover:scale-105 group">
            Try AI Interviewer
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  )
}
