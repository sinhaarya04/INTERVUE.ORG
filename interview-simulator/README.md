# interview-simulator

The first prototype of the Intervue interviewer: a single-page Create React
App where a HeyGen streaming avatar ("Ada") holds a spoken mock interview.

- `src/hooks/useHeygenAvatar.js` requests a streaming token from HeyGen,
  starts the avatar session and exposes `speak(text)`.
- `src/hooks/useSpeechToAvatar.js` listens continuously with the browser Web
  Speech API and hands each final phrase on.
- `src/lib/aiReply.js` calls the OpenAI Chat Completions API
  (`gpt-3.5-turbo`, 60 tokens) with a system prompt that keeps replies to one
  or two sentences, strips brand names and adds a one-time greeting.
- `src/Avatar.jsx` wires microphone -> OpenAI reply -> avatar speech and
  renders the video and transcript.

The full Next.js app at the repository root replaced this prototype.

## Run

```bash
cd interview-simulator
npm install
cp .env.example .env.local   # fill in both keys
npm start                    # http://localhost:3000
```

Needs a browser with the Web Speech API (Chrome) and microphone access.

## Environment variables

| Variable | Used by |
|---|---|
| `REACT_APP_HEYGEN_API_KEY` | `useHeygenAvatar.js`, to create a HeyGen streaming token |
| `REACT_APP_OPENAI_API_KEY` | `aiReply.js`, for chat completions |

**Both keys ship to the browser.** Create React App inlines every
`REACT_APP_*` variable into the JavaScript bundle, and both API calls are
made directly from the page. Anyone who loads a build can read the keys.
Use this only locally with keys you can revoke; a deployed version needs a
small backend that creates the HeyGen token and proxies the OpenAI call.

## Scripts

`npm start`, `npm test`, `npm run build` (output in `build/`, gitignored).
