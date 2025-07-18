import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProblemSection } from "@/components/problem-section"
import { AIInterviewerSection } from "@/components/ai-interviewer-section"
import { FeaturesSection } from "@/components/features-section"
import { DemoSection } from "@/components/demo-section"
import { FeedbackSection } from "@/components/feedback-section"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-slate-900">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <AIInterviewerSection />
      <FeaturesSection />
      <DemoSection />
      <FeedbackSection />
    </div>
  )
}
