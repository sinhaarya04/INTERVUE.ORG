"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAIInterview } from "@/hooks/use-ai-interview"

interface AIInterviewerProps {
  candidateInfo: {
    firstName: string
    lastName: string
    role: string
  }
}

export function AIInterviewer({ candidateInfo }: AIInterviewerProps) {
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [messages, setMessages] = useState<Array<{ text: string; isUser: boolean }>>([])
  const [userInput, setUserInput] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const {
    isSessionActive,
    isListening,
    transcript,
    startSession,
    endSession,
    sendMessage,
    avatarVideoRef,
    userVideoRef,
    transcriptRef,
  } = useAIInterview(candidateInfo)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (!userInput.trim()) return
    sendMessage(userInput)
    setMessages(prev => [...prev, { text: userInput, isUser: true }])
    setUserInput("")
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Meeting Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        </div>
        <div className="text-center">
          <h1 className="text-lg font-semibold text-white">AI Interview Session</h1>
          <p className="text-sm text-gray-400">{candidateInfo.firstName} {candidateInfo.lastName} • {candidateInfo.role}</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-green-400">Live</span>
        </div>
      </header>

      {/* Main Meeting Area */}
      <main className="flex-1 flex flex-col p-6">
        {/* Video Grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* AI Interviewer Video */}
          <div className="relative bg-black rounded-xl overflow-hidden shadow-2xl">
            <video
              ref={avatarVideoRef}
              className="w-full h-full object-cover"
              muted
              autoPlay
              playsInline
            />
            <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm rounded-lg px-3 py-1">
              <span className="text-white text-sm font-medium">AI Interviewer</span>
            </div>
            <div className="absolute top-4 right-4 bg-red-500 rounded-full w-3 h-3 animate-pulse"></div>
          </div>

          {/* User Video */}
          <div className="relative bg-black rounded-xl overflow-hidden shadow-2xl">
            <video
              ref={userVideoRef}
              className="w-full h-full object-cover"
              muted
              autoPlay
              playsInline
            />
            <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm rounded-lg px-3 py-1">
              <span className="text-white text-sm font-medium">You</span>
            </div>
            <div className="absolute top-4 right-4 bg-green-500 rounded-full w-3 h-3"></div>
          </div>
        </div>

        {/* Meeting Info Bar */}
        <div className="bg-gray-800 rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {isSessionActive ? (
                <>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-green-400">Listening</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-sm text-red-400">Recording</span>
                  </div>
                </>
              ) : (
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                  <span className="text-sm text-gray-400">Ready to Start</span>
                </div>
              )}
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-blue-400">HD</span>
              </div>
            </div>
            <div className="text-sm text-gray-400">
              {new Date().toLocaleTimeString()}
            </div>
          </div>
        </div>

        {/* Transcript Panel */}
        <div className="bg-gray-800 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white font-semibold">Live Transcript</h3>
            <div className="flex items-center space-x-2">
              {isSessionActive ? (
                <>
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-green-400">Listening</span>
                </>
              ) : (
                <>
                  <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                  <span className="text-xs text-gray-400">Ready</span>
                </>
              )}
            </div>
          </div>
          <div className="bg-gray-900 rounded-lg p-4 min-h-[80px]">
            <p
              ref={transcriptRef}
              className="text-gray-300 text-sm leading-relaxed"
            >
              {transcript || "Click 'Start Interview' to begin your professional interview."}
            </p>
          </div>
        </div>
      </main>

      {/* Meeting Controls */}
      <footer className="fixed bottom-0 left-0 w-full bg-gray-800 border-t border-gray-700 px-6 py-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          {/* Left Controls */}
          <div className="flex items-center space-x-4">
            <Button
              onClick={startSession}
              disabled={isSessionActive}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-medium transition-colors"
            >
              <div className="w-3 h-3 bg-white rounded-full mr-2"></div>
              Start Interview
            </Button>
            <Button
              onClick={endSession}
              disabled={!isSessionActive}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-medium transition-colors"
            >
              <div className="w-3 h-3 bg-white rounded-full mr-2"></div>
              End Interview
            </Button>
            {isSessionActive && (
              <div className="flex items-center space-x-2 bg-blue-600 px-4 py-2 rounded-full">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span className="text-white text-sm font-medium">Listening</span>
              </div>
            )}
          </div>

          {/* Center Controls */}
          <div className="flex items-center space-x-2">
            <Button
              onClick={() => setIsChatOpen(!isChatOpen)}
              variant="outline"
              className="bg-gray-700 hover:bg-gray-600 border-gray-600 text-white px-4 py-3 rounded-full"
            >
              💬 Chat
            </Button>
            <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">🎤</span>
            </div>
            <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">📹</span>
            </div>
            <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">📊</span>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center space-x-2">
            <div className="text-sm text-gray-400">
              {isSessionActive ? "Interview Active" : "Ready to Start"}
            </div>
            <Button
              onClick={endSession}
              variant="outline"
              className="bg-red-600 hover:bg-red-700 border-red-600 text-white px-4 py-3 rounded-full"
            >
              Leave
            </Button>
          </div>
        </div>
      </footer>

      {/* Meeting Chat Drawer */}
      {isChatOpen && (
        <div className="fixed top-0 right-0 w-80 h-full bg-gray-800 border-l border-gray-700 flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b border-gray-700 bg-gray-900">
            <div className="flex items-center justify-between">
              <h3 className="text-white font-semibold">Meeting Chat</h3>
              <Button
                onClick={() => setIsChatOpen(false)}
                variant="ghost"
                className="text-gray-400 hover:text-white p-1"
              >
                ✕
              </Button>
            </div>
            <p className="text-sm text-gray-400 mt-1">AI Interviewer • You</p>
          </div>
          
          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-800">
            {messages.length === 0 && (
              <div className="text-center text-gray-500 text-sm py-8">
                No messages yet. Start the interview to begin chatting.
              </div>
            )}
            {messages.map((message, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg max-w-[85%] ${
                  message.isUser
                    ? "bg-blue-600 text-white ml-auto"
                    : "bg-gray-700 text-white"
                }`}
              >
                <div className="text-xs text-gray-300 mb-1">
                  {message.isUser ? "You" : "AI Interviewer"}
                </div>
                <div className="text-sm">{message.text}</div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          
          {/* Chat Input */}
          <div className="p-4 border-t border-gray-700 bg-gray-900">
            <div className="flex gap-2">
              <Input
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message..."
                className="flex-1 bg-gray-700 border-gray-600 text-white placeholder-gray-400 rounded-lg"
              />
              <Button
                onClick={handleSendMessage}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 rounded-lg"
              >
                Send
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
} 