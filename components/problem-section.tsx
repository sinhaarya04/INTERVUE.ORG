"use client"

import { useEffect, useRef, useState } from "react"
import { Users, DollarSign, MessageSquare } from "lucide-react"

export function ProblemSection() {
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

  const problems = [
    {
      icon: Users,
      title: "One-Size-Fits-All",
      description: "Generic questions that don't match your industry, role, or experience level.",
      gradient: "from-red-500/20 to-orange-500/20",
      iconColor: "text-red-400",
    },
    {
      icon: DollarSign,
      title: "Expensive Sessions",
      description: "High costs for limited practice sessions with no guarantee of improvement.",
      gradient: "from-yellow-500/20 to-red-500/20",
      iconColor: "text-yellow-400",
    },
    {
      icon: MessageSquare,
      title: "Vague Feedback",
      description: "Surface-level comments that don't provide actionable insights for growth.",
      gradient: "from-purple-500/20 to-pink-500/20",
      iconColor: "text-purple-400",
    },
  ]

  return (
    <section ref={sectionRef} className="min-h-screen flex items-center justify-center px-6 py-20">
      <div
        className={`max-w-7xl mx-auto text-center transition-all duration-1000 delay-200 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
            Traditional mock interviews
            <br />
            <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              are broken.
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Generic questions. Expensive sessions. Unhelpful feedback.
            <br />
            <span className="text-gray-400">It's time for something better.</span>
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <div
              key={problem.title}
              className={`group relative bg-gradient-to-br ${problem.gradient} backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 transition-all duration-700 hover:scale-105 hover:border-slate-600 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDelay: `${400 + index * 200}ms` }}
            >
              <div className="absolute inset-0 bg-slate-800/40 backdrop-blur-sm rounded-3xl"></div>
              <div className="relative z-10">
                <problem.icon
                  className={`w-16 h-16 ${problem.iconColor} mx-auto mb-6 group-hover:scale-110 transition-transform`}
                />
                <h3 className="text-2xl font-bold text-white mb-4">{problem.title}</h3>
                <p className="text-gray-300 leading-relaxed text-lg">{problem.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
