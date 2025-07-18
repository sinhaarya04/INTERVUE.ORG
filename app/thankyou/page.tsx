"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export default function ThankYouPage() {
  const router = useRouter()
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900 px-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-10 max-w-lg w-full shadow-2xl text-center">
        <h1 className="text-5xl font-bold text-white mb-6">Thank You!</h1>
        <p className="text-xl text-blue-100 mb-8">
          Your interview session has ended.<br />
          We appreciate your time and effort.<br />
          Good luck with your application!
        </p>
        <Button
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
          onClick={() => router.push("/")}
        >
          Return to Home
        </Button>
      </div>
    </div>
  )
} 