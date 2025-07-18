"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X, Mail, Bell, Sparkles } from "lucide-react"

interface ComingSoonModalProps {
  isOpen: boolean
  onClose: () => void
  type: "demo" | "pricing"
}

export function ComingSoonModal({ isOpen, onClose, type }: ComingSoonModalProps) {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsLoading(false)
    setIsSubmitted(true)

    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setEmail("")
      onClose()
    }, 3000)
  }

  const modalContent = {
    demo: {
      title: "Demo Coming Soon!",
      subtitle: "We're putting the finishing touches on our interactive demo",
      icon: Sparkles,
    },
    pricing: {
      title: "Pricing Coming Soon!",
      subtitle: "We're finalizing our pricing plans to give you the best value",
      icon: Bell,
    },
  }

  const content = modalContent[type]

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-lg p-0 bg-white border-0 shadow-2xl rounded-3xl">
        <div className="relative p-12">
          {/* Close Button */}
          <Button
            onClick={onClose}
            variant="ghost"
            size="icon"
            className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full"
          >
            <X className="w-6 h-6" />
          </Button>

          {!isSubmitted ? (
            <div className="text-center">
              {/* Icon */}
              <div className="mb-8">
                <div className="w-20 h-20 bg-green-500 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
                  <content.icon className="w-10 h-10 text-white" />
                </div>
              </div>

              {/* Title */}
              <h2 className="text-4xl font-bold text-black mb-4">{content.title}</h2>

              {/* Subtitle */}
              <p className="text-gray-600 text-lg mb-12 leading-relaxed max-w-md mx-auto">{content.subtitle}</p>

              {/* Get Notified Section */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-black mb-2">Get Notified</h3>
                <p className="text-gray-600 text-lg">Be the first to know when it's ready!</p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="text-left">
                  <label className="block text-gray-700 font-medium mb-3 text-lg">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="pl-14 py-4 text-lg border-2 border-gray-200 focus:border-green-500 rounded-2xl bg-gray-50 focus:bg-white transition-colors"
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-4 text-lg font-semibold rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center">
                      <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></div>
                      Subscribing...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center">
                      <Bell className="w-6 h-6 mr-3" />
                      Notify Me
                    </div>
                  )}
                </Button>
              </form>
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold text-black mb-4">You're All Set!</h3>
              <p className="text-gray-600 text-lg">We'll notify you as soon as it's ready.</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
