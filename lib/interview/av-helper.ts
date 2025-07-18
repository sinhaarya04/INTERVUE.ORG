// Type declarations for Web Speech API
interface SpeechRecognition extends EventTarget {
  continuous: boolean
  interimResults: boolean
  lang: string
  start(): void
  stop(): void
  onresult: ((event: SpeechRecognitionEvent) => void) | null
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null
  onend: (() => void) | null
}

interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string
}

interface SpeechRecognitionResultList {
  length: number
  item(index: number): SpeechRecognitionResult
  [index: number]: SpeechRecognitionResult
}

interface SpeechRecognitionResult {
  isFinal: boolean
  length: number
  item(index: number): SpeechRecognitionAlternative
  [index: number]: SpeechRecognitionAlternative
}

interface SpeechRecognitionAlternative {
  transcript: string
  confidence: number
}

type MaybeWin = typeof window & {
  SpeechRecognition?: new () => SpeechRecognition
  webkitSpeechRecognition?: new () => SpeechRecognition
}

const SpeechRecognition: (new () => SpeechRecognition) | undefined =
  typeof window !== 'undefined' 
    ? (window as MaybeWin).SpeechRecognition ||
      (window as MaybeWin).webkitSpeechRecognition
    : undefined

export interface AVHelperOptions {
  transcriptEl: HTMLParagraphElement
  userVideoEl: HTMLVideoElement
  onUserSpeech: (text: string) => Promise<void> | void
}

export class AVHelper {
  private recognizer: SpeechRecognition | null = null
  private listening = false
  private userStream: MediaStream | null = null
  private echoShield = ""
  private emotionWorker: Worker | null = null
  private static readonly MIN_WORDS = 3

  constructor(private opts: AVHelperOptions) {
    this.initSTT()
  }

  /* ---------- Speech‑to‑Text ---------- */
  private initSTT() {
    if (!SpeechRecognition) {
      console.warn("STT not supported in this browser")
      return
    }

    this.recognizer = new SpeechRecognition()
    this.recognizer.continuous = true
    this.recognizer.interimResults = true
    this.recognizer.lang = "en-US"

    this.recognizer.onresult = async (ev: SpeechRecognitionEvent) => {
      let interim = ""
      let final = ""
      for (const r of ev.results as any) {
        if (r.isFinal) final += r[0].transcript
        else interim += r[0].transcript
      }
      this.setTranscript(final || interim)

      const clean = final.trim()
      if (!clean) return

      const enoughWords = clean.split(/\s+/).length >= AVHelper.MIN_WORDS
      const isEcho = clean.toLowerCase() === this.echoShield.toLowerCase()

      if (enoughWords && !isEcho) {
        await this.opts.onUserSpeech(clean)
        this.recognizer!.stop() // pause while avatar talks
      }
    }

    this.recognizer.onerror = (e: SpeechRecognitionErrorEvent) => {
      if (e.error === "aborted" || e.error === "no-speech") return
      this.setTranscript(e.error)
    }

    this.recognizer.onend = () => {
      if (this.listening) this.recognizer!.start()
    }
  }

  public micOn() {
    if (!this.recognizer || this.listening) return
    try {
      this.recognizer.start()
      this.listening = true
      document.body.classList.add("listening")
      this.setTranscript("…")
    } catch {
      /* recognition already active – ignore */
    }
  }

  public micOff() {
    if (this.recognizer && this.listening) {
      this.recognizer.stop()
      this.listening = false
      document.body.classList.remove("listening")
    }
  }

  public setEchoShield(text: string) {
    this.echoShield = text.trim()
  }

  private setTranscript(text: string) {
    this.opts.transcriptEl.style.animation = "none"
    void this.opts.transcriptEl.offsetWidth
    this.opts.transcriptEl.textContent = text
    this.opts.transcriptEl.style.animation = ""
  }

  /* ---------- Webcam ---------- */
  public async startCamera() {
    if (this.userStream) return // already started

    this.userStream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: false,
    })
    this.opts.userVideoEl.srcObject = this.userStream
    await this.opts.userVideoEl.play()
    this.opts.userVideoEl.classList.add("stream-active")

    await new Promise<void>((r) => {
      if (this.opts.userVideoEl.videoWidth) return r()
      this.opts.userVideoEl.onloadedmetadata = () => r()
    })

    /* ── 👇 NEW – create (or reuse) the worker ── */
    if (!this.emotionWorker && typeof window !== 'undefined') {
      this.emotionWorker = new Worker("/worker-emotion.js")
      // expose globally so the welcome page can attach a listener
      ;(window as any).emotionWorker = this.emotionWorker
    }

    const w = this.opts.userVideoEl.videoWidth
    const h = this.opts.userVideoEl.videoHeight
    const canvas = document.createElement("canvas")
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext("2d")!

    setInterval(() => {
      ctx.drawImage(this.opts.userVideoEl, 0, 0, w, h)
      this.emotionWorker!.postMessage(canvas.toDataURL("image/jpeg"))
    }, 300)
  }

  public stopCamera() {
    this.userStream?.getTracks().forEach((t) => t.stop())
    this.userStream = null
    this.opts.userVideoEl.srcObject = null
    this.opts.userVideoEl.classList.remove("stream-active")
  }

  public dispose() {
    this.micOff()
    this.stopCamera()
    this.emotionWorker?.terminate()
    ;(window as any).emotionWorker = null // clean global ref
    this.setTranscript("")
  }
} 