"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Upload, ArrowRight, CheckCircle } from "lucide-react"

export default function OnboardingPage() {
  const [userName] = useState("John") // This would come from auth context
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [selectedCompany, setSelectedCompany] = useState("")
  const [otherCompany, setOtherCompany] = useState("")
  const [isUploading, setIsUploading] = useState(false)
  const router = useRouter()

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setSelectedFile(file)
    }
  }

  const handleContinue = async () => {
    setIsUploading(true)
    // Simulate upload
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsUploading(false)
    router.push("/dashboard")
  }

  const companies = [
    "Google",
    "Microsoft",
    "Apple",
    "Amazon",
    "Meta",
    "Netflix",
    "Tesla",
    "McKinsey & Company",
    "Boston Consulting Group",
    "Bain & Company",
    "Goldman Sachs",
    "JPMorgan Chase",
    "Morgan Stanley",
    "Other",
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-violet-50 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-black mb-4">
            Welcome,{" "}
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
              {userName}
            </span>
          </h1>
          <p className="text-xl text-gray-600">Let's personalize your interview experience</p>
        </div>

        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-2xl">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-black">Upload Your Resume</CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* File Upload Section */}
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors">
                <input
                  type="file"
                  id="resume-upload"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <label htmlFor="resume-upload" className="cursor-pointer">
                  {selectedFile ? (
                    <div className="space-y-4">
                      <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
                      <div>
                        <p className="text-lg font-medium text-green-600">File uploaded successfully!</p>
                        <p className="text-gray-600">{selectedFile.name}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                      <div>
                        <p className="text-lg font-medium text-gray-700">Drop your resume here</p>
                        <p className="text-gray-500">or click to browse (PDF, DOC, DOCX)</p>
                      </div>
                    </div>
                  )}
                </label>
              </div>

              <Button variant="outline" className="w-full py-3 rounded-xl bg-transparent">
                Skip for now
              </Button>
            </div>

            {/* Company Selection */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-black">Which company are you preparing for?</h3>
              <Select value={selectedCompany} onValueChange={setSelectedCompany}>
                <SelectTrigger className="w-full py-3 border-2 border-gray-200 rounded-xl">
                  <SelectValue placeholder="Select a company (optional)" />
                </SelectTrigger>
                <SelectContent>
                  {companies.map((company) => (
                    <SelectItem key={company} value={company}>
                      {company}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Other Company Input */}
              {selectedCompany === "Other" && (
                <div className="space-y-2 animate-in slide-in-from-top-2 duration-300">
                  <Label htmlFor="other-company" className="text-sm font-medium text-gray-700">
                    Please specify
                  </Label>
                  <Input
                    id="other-company"
                    type="text"
                    value={otherCompany}
                    onChange={(e) => setOtherCompany(e.target.value)}
                    placeholder="Enter company name"
                    className="w-full py-3 border-2 border-gray-200 focus:border-blue-500 rounded-xl"
                  />
                </div>
              )}
            </div>

            {/* Continue Button */}
            <Button
              onClick={handleContinue}
              disabled={isUploading}
              className="w-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white py-4 rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              {isUploading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                  Processing...
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  Continue<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right w-5 h-5 ml-2"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                  <ArrowRight className="w-5 h-5 ml-2" />
                </div>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
