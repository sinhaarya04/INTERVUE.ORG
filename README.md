# INTERVUE.ORG

[![Repo](https://img.shields.io/badge/GitHub-INTERVUE.ORG-181717?logo=github)](https://github.com/sinhaarya04/INTERVUE.ORG)

## Overview

This is a Next.js landing page for Intervue.org with integrated AI interview functionality using HeyGen's streaming avatar technology.

## Features

- Project-specific implementation and experiments

## Tech Stack

- Node.js
- React
- Next.js
- Tailwind CSS
- pnpm

## Getting Started

### Prerequisites

- Git
- A recent runtime for the stack above (e.g., Python 3.10+ or Node 18+)

### Installation

```bash
pnpm install
```

### Run / Usage

```bash
pnpm run dev
```

## Project Structure

- `app/`
- `components/`
- `hooks/`
- `lib/`
- `public/`
- `styles/`
- `components.json`
- `next.config.mjs`
- `package-lock.json`
- `package.json`

## Roadmap

- [ ] Add clearer usage examples and expected outputs
- [ ] Add tests / CI (if applicable)
- [ ] Document data sources and assumptions (if applicable)

## License

No license file found in this repository.


---

## Notes / Original README

The content below is preserved from the previous README for reference.

# Intervue Landing Page with AI Interview Integration

This is a Next.js landing page for Intervue.org with integrated AI interview functionality using HeyGen's streaming avatar technology.

## Features

### Landing Page
- Modern, responsive design with gradient backgrounds
- Hero section with call-to-action buttons
- Feature sections highlighting AI interview capabilities
- Sign-up modal for user registration

### AI Interview System
- **Real-time Avatar Streaming**: Uses HeyGen's streaming avatar technology
- **Speech Recognition**: Built-in browser speech-to-text functionality
- **AI-Powered Responses**: OpenAI GPT integration for intelligent interview questions
- **Emotion Detection**: Face-api.js integration for facial expression analysis
- **Webcam Integration**: Real-time video capture for user interaction

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, Radix UI components
- **AI Avatar**: HeyGen Streaming Avatar SDK
- **AI Responses**: OpenAI GPT-3.5/4 API
- **Speech Recognition**: Web Speech API
- **Emotion Detection**: Face-api.js with TensorFlow.js

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env.local` file with:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   HEYGEN_API_KEY=your_heygen_api_key_here
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Access the Application**
   - Landing page: `http://localhost:3000`
   - Interview page: `http://localhost:3000/interview`

## Usage

### Starting an Interview
1. Click "Start Free Trial" on the landing page
2. Fill in your name and role information
3. Click "Enter Interview" to begin
4. Grant camera and microphone permissions
5. Click "Start Interview" to begin the AI interview session

### Interview Features
- **Voice Interaction**: Speak naturally with the AI interviewer
- **Text Chat**: Type responses in the chat drawer
- **Real-time Feedback**: See your facial expressions analyzed
- **Session Control**: Start/stop interview sessions as needed

## File Structure

```
├── app/
│   ├── interview/
│   │   └── page.tsx          # Interview page component
│   └── page.tsx              # Landing page
├── components/
│   ├── ai-interviewer.tsx    # Main interview interface
│   ├── signup-modal.tsx      # User registration modal
│   └── ui/                   # Reusable UI components
├── hooks/
│   └── use-ai-interview.ts   # Interview logic hook
├── lib/
│   └── interview/
│       ├── openai-assistant.ts  # OpenAI integration
│       └── av-helper.ts         # Audio/Video helper
└── public/
    └── worker-emotion.js     # Emotion detection worker
```

## API Integration

### HeyGen Avatar
- Uses HeyGen's streaming avatar API for real-time avatar generation
- Supports multiple avatar personalities and languages
- Handles token-based authentication

### OpenAI Assistant
- Dual-mode operation: fast stateless responses and stateful conversations
- Customized for interview scenarios
- Supports role-specific interview questions

### Speech Recognition
- Browser-native Web Speech API
- Continuous listening with echo cancellation
- Automatic pause/resume during avatar speech

## Browser Compatibility

- **Required**: Modern browsers with Web Speech API support
- **Recommended**: Chrome, Firefox, Safari (latest versions)
- **Features**: Camera access, microphone access, WebGL support

## Development Notes

- The emotion detection worker runs in a separate thread for performance
- All API keys are currently hardcoded for demo purposes
- Face-api.js models need to be downloaded to `/public/models/` for emotion detection
- The system gracefully degrades when features aren't available

## Security Considerations

- API keys should be moved to environment variables in production
- Implement proper user authentication and session management
- Add rate limiting for API calls
- Consider data privacy for video/audio streams

## Future Enhancements

- [ ] User authentication and session management
- [ ] Interview history and analytics
- [ ] Custom avatar selection
- [ ] Multi-language support
- [ ] Interview scoring and feedback
- [ ] Integration with job application systems
