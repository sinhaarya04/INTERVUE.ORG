"use client"

import { useRef, useState, useCallback, useEffect } from "react"
import StreamingAvatar, { AvatarQuality, StreamingEvents, TaskType } from "@heygen/streaming-avatar"
import { OpenAIAssistant } from "@/lib/interview/openai-assistant"
import { AVHelper } from "@/lib/interview/av-helper"
import { useRouter } from "next/navigation"

interface CandidateInfo {
  firstName: string
  lastName: string
  role: string
}

export function useAIInterview(candidateInfo: CandidateInfo) {
  const [isSessionActive, setIsSessionActive] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const router = useRouter()
  const avatarVideoRef = useRef<HTMLVideoElement>(null)
  const userVideoRef = useRef<HTMLVideoElement>(null)
  const transcriptRef = useRef<HTMLParagraphElement>(null)

  const avatarRef = useRef<StreamingAvatar | null>(null)
  const sessionDataRef = useRef<any>(null)
  const oaAssistantRef = useRef<OpenAIAssistant | null>(null)
  const avHelperRef = useRef<AVHelper | null>(null)

  // Initialize AV Helper
  useEffect(() => {
    if (transcriptRef.current && userVideoRef.current) {
      avHelperRef.current = new AVHelper({
        transcriptEl: transcriptRef.current,
        userVideoEl: userVideoRef.current,
        onUserSpeech: handleUserMessage,
      })
    }

    return () => {
      avHelperRef.current?.dispose()
    }
  }, [])

  // Fetch access token
  const fetchAccessToken = useCallback(async (): Promise<string> => {
    const res = await fetch("https://api.heygen.com/v1/streaming.create_token", {
      method: "POST",
      headers: { 
        "x-api-key": "NDFhOWVmNzdkNDVmNDY3ZTk4NzdiM2NjZjc5YjkwZDItMTc1MTAyMzA2NQ==" 
      },
    })
    return (await res.json()).data.token
  }, [])

  // Handle user message
  const handleUserMessage = useCallback(async (text: string) => {
    if (!avatarRef.current || !oaAssistantRef.current) return

    avHelperRef.current?.micOff()
    setTranscript(text)

    try {
      const botQ = await oaAssistantRef.current.quickResponse(text)
      avHelperRef.current?.setEchoShield(botQ)
      setTranscript(botQ)
      await avatarRef.current.speak({ text: botQ, taskType: TaskType.REPEAT })
    } catch (err) {
      console.error(err)
    } finally {
      avHelperRef.current?.micOn()
    }
  }, [])

  // Start session
  const startSession = useCallback(async () => {
    if (!avatarVideoRef.current || !userVideoRef.current || !transcriptRef.current) return

    setIsLoading(true)
    try {
      await avHelperRef.current?.startCamera()

      const token = await fetchAccessToken()
      avatarRef.current = new StreamingAvatar({ token })
      
      oaAssistantRef.current = new OpenAIAssistant(
        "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",
        candidateInfo.role
      )
      await oaAssistantRef.current.initialize()

      avatarRef.current.on(StreamingEvents.STREAM_READY, (e) => {
        if (avatarVideoRef.current) {
          avatarVideoRef.current.muted = true
          avatarVideoRef.current.srcObject = e.detail
          avatarVideoRef.current.play().then(() => {
            if (avatarVideoRef.current) {
              avatarVideoRef.current.muted = false
              avatarVideoRef.current.classList.add("stream-active")
            }
          }).catch(console.error)
        }
      })

      avatarRef.current.on(StreamingEvents.STREAM_DISCONNECTED, () => {
        if (avatarVideoRef.current) {
          avatarVideoRef.current.srcObject = null
          avatarVideoRef.current.classList.remove("stream-active")
        }
        avatarRef.current = null
        sessionDataRef.current = null
        setIsSessionActive(false)
      })

      sessionDataRef.current = await avatarRef.current.createStartAvatar({
        quality: AvatarQuality.Low,
        avatarName: "Wayne_20240711",
        language: "English",
      })

      const greet = `Hi ${candidateInfo.firstName}, I'm your interviewer today for the ${candidateInfo.role} position. How are you doing today?`
      avHelperRef.current?.setEchoShield(greet)
      setTranscript(greet)
      await avatarRef.current.speak({ text: greet, taskType: TaskType.REPEAT })

      setIsSessionActive(true)
      avHelperRef.current?.micOn()
    } catch (err) {
      console.error("Failed to start session:", err)
      avHelperRef.current?.stopCamera()
    } finally {
      setIsLoading(false)
    }
  }, [candidateInfo, fetchAccessToken])

  // End session
  const endSession = useCallback(async () => {
    try {
      if (avatarRef.current && sessionDataRef.current) {
        await avatarRef.current.stopAvatar()
      }
    } catch (_) {
      /* ignore */
    } finally {
      if (avatarVideoRef.current) {
        avatarVideoRef.current.srcObject = null
        avatarVideoRef.current.classList.remove("stream-active")
      }
      avatarRef.current = null
      sessionDataRef.current = null
      avHelperRef.current?.dispose()
      setIsSessionActive(false)
      setTranscript("")
      router.push("/thankyou")
    }
  }, [router])

  // Send message
  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim()) return
    await handleUserMessage(text)
  }, [handleUserMessage])

  return {
    isSessionActive,
    isListening,
    transcript,
    isLoading,
    startSession,
    endSession,
    sendMessage,
    avatarVideoRef,
    userVideoRef,
    transcriptRef,
  }
} 