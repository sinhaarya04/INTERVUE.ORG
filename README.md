<div align="center">

# 🎙️ INTERVUE.ORG

### **Practice interviews with a photorealistic AI interviewer — face, voice, and feedback**

[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![HeyGen](https://img.shields.io/badge/HeyGen-Streaming%20Avatar-6C47FF?style=for-the-badge)](https://heygen.com)
[![OpenAI](https://img.shields.io/badge/OpenAI-GPT-412991?style=for-the-badge&logo=openai&logoColor=white)](https://openai.com)

**Speak. It listens. It answers. It reads your face.**

</div>

---

## ✨ What It Does

Intervue puts you in front of a **live-streamed AI avatar** that conducts a real interview: it asks role-specific questions, listens to your spoken answers, responds intelligently, and analyzes your facial expressions in real time — so you can rehearse the whole experience before the stakes are real.

## 🧠 How It Works

| Layer | Tech | Role |
|-------|------|------|
| 🗣️ Avatar | **HeyGen Streaming Avatar SDK** | Photorealistic interviewer, streamed in real time |
| 💬 Brain | **OpenAI GPT** | Role-aware interview questions & follow-ups (fast stateless + stateful conversation modes) |
| 👂 Ears | **Web Speech API** | Browser-native speech-to-text, continuous listening with echo cancellation, auto-pauses while the avatar speaks |
| 👀 Eyes | **face-api.js + TensorFlow.js** | Emotion detection from your webcam, running in a dedicated web worker |
| 🎨 UI | **Tailwind CSS + Radix UI** | Landing page, signup modal, interview room with chat drawer |

## 🚀 Getting Started

```bash
npm install
```

Create `.env.local`:

```env
OPENAI_API_KEY=your_openai_api_key_here
HEYGEN_API_KEY=your_heygen_api_key_here
```

```bash
npm run dev
```

- Landing page → `http://localhost:3000`
- Interview room → `http://localhost:3000/interview`

> face-api.js models must be downloaded to `/public/models/` for emotion detection.

## 🎮 Using It

1. Hit **Start Free Trial** on the landing page
2. Enter your name + target role
3. Grant camera & mic permissions
4. **Start Interview** — speak naturally, or type in the chat drawer
5. Watch real-time expression feedback while you answer

## 📁 Structure

```
app/
├── page.tsx                  # Landing page
└── interview/page.tsx        # Interview room
components/
├── ai-interviewer.tsx        # Main interview interface
└── signup-modal.tsx          # Registration modal
hooks/use-ai-interview.ts     # Interview orchestration
lib/interview/
├── openai-assistant.ts       # GPT integration
└── av-helper.ts              # Audio/video plumbing
public/worker-emotion.js      # Emotion-detection worker thread
interview-simulator/          # Earlier Create React App prototype (HeyGen avatar + OpenAI replies), see its README
```

## 🔐 Security Notes

- Move all API keys to environment variables — never hardcode them
- Add auth/session management and API rate limiting before production
- Video/audio streams are sensitive — handle with privacy in mind

## 🔮 Roadmap

- [ ] Interview history & analytics
- [ ] Custom avatar selection
- [ ] Multi-language support
- [ ] Interview scoring & structured feedback
- [ ] ATS / job-application integrations
