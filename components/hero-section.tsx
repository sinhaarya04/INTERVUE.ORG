"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"
import { InterviewQuestions } from "./interview-questions"
import { SignUpModal } from "./signup-modal"
import { ComingSoonModal } from "./coming-soon-modal"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [showSignUpModal, setShowSignUpModal] = useState(false)
  const [showDemoModal, setShowDemoModal] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <>
      <section className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
        <div
          className={`max-w-5xl mx-auto text-center relative z-10 transition-all duration-1000 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="mb-8">
            <div className="inline-block bg-gradient-to-r from-blue-600/20 to-violet-600/20 backdrop-blur-sm border border-blue-500/30 rounded-full px-6 py-2 mb-8">
              <span className="text-blue-300 text-sm font-medium">✨ The Future of Interview Preparation</span>
            </div>
          </div>

          <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold text-white mb-8 tracking-tight leading-none">
            <span className="bg-gradient-to-r from-white via-blue-100 to-violet-100 bg-clip-text text-transparent">
              INTERVUE
            </span>
            <span className="text-white/90">.ORG</span>
          </h1>

          <p className="text-2xl md:text-3xl text-gray-300 mb-12 font-light max-w-3xl mx-auto leading-relaxed">
            Master your next interview with AI-powered mock sessions tailored to your dream company.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button
              onClick={() => setShowSignUpModal(true)}
              className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white px-8 py-4 text-lg font-medium rounded-full transition-all duration-300 shadow-lg hover:shadow-xl group"
            >
              Start Free Trial
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              onClick={() => setShowDemoModal(true)}
              variant="outline"
              className="border-2 border-white/20 text-white hover:bg-white/10 px-8 py-4 text-lg font-medium rounded-full backdrop-blur-sm bg-transparent"
            >
              <Play className="w-5 h-5 mr-2" />
              Watch Demo
            </Button>


          </div>
        </div>

        {/* Interview Questions Bar */}
        <InterviewQuestions />

        {/* Enhanced Background Animation */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-violet-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-violet-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>

          {/* Floating particles */}
          <div className="absolute top-20 left-20 w-2 h-2 bg-blue-400/30 rounded-full animate-float"></div>
          <div className="absolute top-40 right-32 w-3 h-3 bg-violet-400/30 rounded-full animate-float-delayed"></div>
          <div className="absolute bottom-32 left-1/3 w-2 h-2 bg-cyan-400/30 rounded-full animate-float"></div>
          <div className="absolute bottom-20 right-20 w-3 h-3 bg-pink-400/30 rounded-full animate-float-delayed"></div>
        </div>
      </section>

      <SignUpModal isOpen={showSignUpModal} onClose={() => setShowSignUpModal(false)} />
      <ComingSoonModal isOpen={showDemoModal} onClose={() => setShowDemoModal(false)} type="demo" />
    </>
  )
}
