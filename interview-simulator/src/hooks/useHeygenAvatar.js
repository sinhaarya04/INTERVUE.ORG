import { useEffect, useRef, useCallback } from "react";
import StreamingAvatar, {
  AvatarQuality,
  StreamingEvents,
} from "@heygen/streaming-avatar";


const HEYGEN_API_KEY = process.env.REACT_APP_HEYGEN_API_KEY;

const DEMO_AVATAR_NAME = "Wayne_20240711";

export default function useHeygenAvatar() {
  const videoRef = useRef(null);
  const avatarRef = useRef(null);     

  const speak = useCallback(async (text) => {
    if (!text?.trim() || !avatarRef.current) return;
    await avatarRef.current.speak({ text });
  }, []);

 
  useEffect(() => {
    let mounted = true;

    async function startSession() {
     
      const { data } = await fetch(
        "https://api.heygen.com/v1/streaming.create_token",
        {
          method: "POST",
          headers: { "x-api-key": HEYGEN_API_KEY },
        }
      ).then((r) => r.json());

      if (!mounted) return;

  
      const avatar = new StreamingAvatar({ token: data.token });
      avatarRef.current = avatar;


      avatar.on(StreamingEvents.STREAM_READY, (ev) => {
        if (!videoRef.current) return;
        videoRef.current.srcObject = ev.detail;
        videoRef.current.play().catch(console.error);
      });

     
      await avatar.createStartAvatar({
        avatarName: DEMO_AVATAR_NAME,
        quality: AvatarQuality.High,
      });
    }

    startSession();

    
    return () => {
      mounted = false;
      avatarRef.current?.stopAvatar();
      avatarRef.current = null;
    };
  }, []);

  return { videoRef, speak };
}


