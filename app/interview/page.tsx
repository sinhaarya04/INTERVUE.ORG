"use client"

import { useEffect, useState } from "react"
import { AIInterviewer } from "@/components/ai-interviewer"

export default function InterviewPage() {
  const [candidateInfo, setCandidateInfo] = useState<{
    firstName: string
    lastName: string
    role: string
  } | null>(null)

  useEffect(() => {
    // Get candidate info from session storage or URL params
    const firstName = sessionStorage.getItem("candidateFirst") || ""
    const lastName = sessionStorage.getItem("candidateLast") || ""
    const role = sessionStorage.getItem("candidateRole") || ""

    if (firstName && lastName && role) {
      setCandidateInfo({ firstName, lastName, role })
    }
  }, [])

  if (!candidateInfo) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 flex items-center justify-center">
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 max-w-md w-full mx-4">
          <h1 className="text-3xl font-bold text-white text-center mb-6">
            Welcome to AIVA
          </h1>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              const formData = new FormData(e.currentTarget)
              const firstName = formData.get("firstName") as string
              const lastName = formData.get("lastName") as string
              const role = formData.get("role") as string
              
              sessionStorage.setItem("candidateFirst", firstName)
              sessionStorage.setItem("candidateLast", lastName)
              sessionStorage.setItem("candidateRole", role)
              
              setCandidateInfo({ firstName, lastName, role })
            }}
            className="space-y-4"
          >
            <input
              name="firstName"
              placeholder="First name"
              required
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-white/40"
            />
            <input
              name="lastName"
              placeholder="Last name"
              required
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-white/40"
            />
            <input
              name="role"
              placeholder="Role (e.g. Front-End Dev)"
              required
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-white/40"
            />
            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl transition-colors"
            >
              Enter Interview
            </button>
          </form>
        </div>
      </div>
    )
  }

  return <AIInterviewer candidateInfo={candidateInfo} />
} 