import { useEffect, useRef, useState } from "react";

/**
 * Continuously listens to the user's microphone via the Web-Speech API.
 * Each *final* phrase is piped into the speak() callback.
 *
 * @param {(text: string) => void} speakFn  Avatar's speak function
 * @return {string} liveTranscript          Latest running transcript
 */
export default function useSpeechToAvatar(speakFn) {
  const [liveTranscript, setLiveTranscript] = useState("");
  const recogRef = useRef(null);
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  useEffect(() => {
    if (!SpeechRecognition) {
      console.warn("Speech-recognition not supported in this browser.");
      return;
    }

    const recog = new SpeechRecognition();
    recogRef.current = recog;
    recog.continuous = true;
    recog.interimResults = true;
    recog.lang = "en-US";

    recog.onresult = (ev) => {
      let txt = "";
      for (let i = 0; i < ev.results.length; i++) {
        txt += ev.results[i][0].transcript;
      }
      setLiveTranscript(txt);

      const last = ev.results[ev.results.length - 1];
      if (last.isFinal && last[0].transcript.trim()) {
        speakFn(last[0].transcript.trim());
      }
    };

    recog.onerror = (e) =>
      console.error("Speech-recognition error:", e.error);

    recog.onend = () => recog.start(); // keep listening
    recog.start();

    return () => recog.stop();
  }, [speakFn, SpeechRecognition]);

  return liveTranscript;
} 