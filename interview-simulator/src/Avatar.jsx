import React, { useEffect, useRef, useState } from "react";
import useHeygenAvatar from "./hooks/useHeygenAvatar";
import { aiReply } from "./lib/aiReply";

export default function AvatarPlayer() {
  /* ── HeyGen stream ── */
  const { videoRef: avatarVideo, speak: heygenSpeak } = useHeygenAvatar();

  /* ── Webcam (video-only) ── */
  const camRef = useRef(null);
  const [camErr, setCamErr] = useState("");
  useEffect(() => {
    let stream = null;
    
    navigator.mediaDevices
      .getUserMedia({ video: true, audio: false })
      .then((s) => { 
        stream = s;
        if (camRef.current) {
          camRef.current.srcObject = s; 
          camRef.current.play().catch(console.error);
        }
      })
      .catch((e) => setCamErr(`${e.name}: ${e.message}`));
      
    return () => {
      if (stream) {
        stream.getTracks().forEach(t => t.stop());
      }
    };
  }, []);

  /* ── Speech-Recognition ── */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  const [srOn, setSrOn]   = useState(false);
  const [srErr, setSrErr] = useState("");
  const [liveTxt, setLive] = useState("");
  const recogRef = useRef(null);

  /* buffers & chat state */
  const bufRef    = useRef([]);
  const timerRef  = useRef(null);
  const [audioOn, setAudioOn]   = useState(false);
  const [greeted, setGreeted]   = useState(false);
  const [history, setHistory]   = useState([]);

  /* pause/resume SR helpers */
  const pauseSR  = () => { recogRef.current?.stop(); recogRef.current = null; };
  const resumeSR = () => { if (srOn) startSR(); };

  /* speak wrapper (plain string) */
  const speak = async (text) => {
    if (!text) return;

    console.log("🎤 Speaking through HeyGen:", text);
    pauseSR();                         // avoid SR hearing the avatar

    if (!audioOn && avatarVideo.current) {
      avatarVideo.current.muted = false;
      avatarVideo.current.play().catch(() => {});
      setAudioOn(true);
    }

    try {
      await heygenSpeak(text);         // ← Wait for HeyGen to process
      console.log("✅ HeyGen speak completed");
    } catch (error) {
      console.error("❌ HeyGen speak error:", error);
    }

    /* rough duration estimate */
    const dur = Math.min(8000, Math.max(1500, text.length * 45));
    setTimeout(resumeSR, dur);
  };

  /* flush buffer → AI → speak */
  const flush = () => {
    if (!bufRef.current.length) return;
    const userLine = bufRef.current.join(" ").trim();
    bufRef.current = [];
    if (userLine.length < 3) return;

    setHistory((h) => {
      const hist = [...h, { role: "user", content: userLine }];
      generateReply(userLine, hist);
      return hist;
    });
  };

  const generateReply = async (userLine, latest) => {
    console.log("🤖 Generating AI reply for:", userLine);
    let bot = "";
    try { 
      bot = await aiReply(userLine, latest, greeted); 
      console.log("🤖 AI Response:", bot);
    }
    catch (e) { 
      console.error("❌ AI Error:", e); 
      bot = "I'm having trouble processing that right now."; 
    }

    setHistory((h) => [...h, { role: "assistant", content: bot }]);
    console.log("🎤 About to speak:", bot);
    speak(bot);
    if (!greeted) setGreeted(true);
  };

  /* start SR */
  const startSR = () => {
    if (!SR) { setSrErr("Speech API unsupported"); return; }
    if (recogRef.current) return;

    const r = new SR();
    recogRef.current = r;
    r.continuous = true;
    r.interimResults = true;
    r.lang = "en-US";

    r.onresult = (e) => {
      setLive(Array.from(e.results).map(r => r[0].transcript).join(""));
      const last = e.results[e.results.length - 1];
      if (last.isFinal && last[0].transcript.trim()) {
        clearTimeout(timerRef.current);
        bufRef.current.push(last[0].transcript.trim());
        if (/[.!?]$/.test(last[0].transcript)) flush();
        else timerRef.current = setTimeout(flush, 800);
      }
    };
    r.onerror = (e) => { if (e.error !== "aborted") setSrErr(e.error); };
    r.onend   = () => { recogRef.current = null; };
    r.start();
    setSrErr("");
  };

  /* manual textbox */
  const [manual, setManual] = useState("");
  const sendManual = (e) => {
    e.preventDefault();
    const userLine = manual.trim();
    if (!userLine) return;
    clearTimeout(timerRef.current);
    bufRef.current = [];
    setManual("");
    setLive("");
    setHistory((h) => {
      const hist = [...h, { role: "user", content: userLine }];
      generateReply(userLine, hist);
      return hist;
    });
  };

  return (
    <>
      <div style={{ display:"flex", width:"100vw", height:"100vh" }}>
        <video ref={avatarVideo} autoPlay playsInline muted style={vidCss}/>
        <video ref={camRef}     autoPlay playsInline muted style={vidCss}/>
      </div>

      <div style={barCss}>
        {!srOn ? (
          <button style={btnCss} onClick={() => { setSrOn(true); startSR(); }}>
            🎙️ Enable Voice
          </button>
        ) : (
          <div style={{ color:"#0f0", minHeight:"1.4rem" }}>
            {liveTxt || "Listening…"}
          </div>
        )}

        <form onSubmit={sendManual} style={{ display:"flex", gap:"0.8rem" }}>
          <input
            value={manual}
            onChange={e => setManual(e.target.value)}
            placeholder="Type & Enter (optional)…"
            style={inpCss}
          />
          <button style={btnCss}>Send</button>
          <button 
            type="button" 
            style={{...btnCss, background:"#059669"}}
            onClick={() => generateReply("Hello, can you hear me?", history)}
          >
            Test AI
          </button>
          <button 
            type="button" 
            style={{...btnCss, background:"#dc2626"}}
            onClick={() => {
              console.log("🧪 Testing direct HeyGen speak...");
              speak("This is a direct test of HeyGen speaking.");
            }}
          >
            Test HeyGen
          </button>
        </form>
      </div>

      {(camErr || srErr) && (
        <div style={errCss}>
          {camErr && <div>Camera: {camErr}</div>}
          {srErr && <div>Speech-Rec: {srErr}</div>}
        </div>
      )}
    </>
  );
}

/* — styles — */
const vidCss = { width:"50vw", height:"100vh", objectFit:"cover" };
const barCss = {
  position:"fixed", bottom:0, width:"100%",
  backdropFilter:"blur(8px)", background:"rgba(0,0,0,0.55)",
  padding:"1rem", display:"flex", flexDirection:"column", gap:"0.75rem",
};
const btnCss = {
  padding:"0.75rem 1.4rem", background:"#2563eb",
  color:"#fff", border:"none", borderRadius:"0.5rem", fontWeight:600,
};
const inpCss = {
  flex:1, padding:"0.8rem 1rem", borderRadius:"0.5rem",
  border:"1px solid #444", background:"#222", color:"#eee",
};
const errCss = {
  position:"fixed", top:12, left:"50%", transform:"translateX(-50%)",
  background:"rgba(120,0,0,0.9)", color:"#fff", padding:"0.55rem 1rem",
  borderRadius:"0.5rem", whiteSpace:"pre-wrap",
}; 