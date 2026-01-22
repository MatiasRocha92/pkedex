import { useCallback, useEffect } from "react";

// Singleton AudioContext to prevent browser limit issues and allow global resume
let audioCtx = null;

const getAudioContext = () => {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      audioCtx = new AudioContext();
    }
  }
  return audioCtx;
};

export const useRetroAudio = () => {
  // Try to resume AudioContext on mount (or attach listeners to do so)
  useEffect(() => {
    const handleInteraction = () => {
      const ctx = getAudioContext();
      if (ctx && ctx.state === "suspended") {
        ctx.resume();
      }
    };

    // Browsers require a user gesture to start AudioContext
    window.addEventListener("click", handleInteraction);
    window.addEventListener("keydown", handleInteraction);

    return () => {
      window.removeEventListener("click", handleInteraction);
      window.removeEventListener("keydown", handleInteraction);
    };
  }, []);

  const playSound = useCallback((type = "hover") => {
    const ctx = getAudioContext();
    if (!ctx) return;

    // Ensure context is running (try to resume if allowed)
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    const now = ctx.currentTime;

    if (type === "hover") {
      // Short high blip
      oscillator.type = "square";
      oscillator.frequency.setValueAtTime(800, now);
      oscillator.frequency.exponentialRampToValueAtTime(1200, now + 0.05);
      gainNode.gain.setValueAtTime(0.05, now);
      gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      oscillator.start(now);
      oscillator.stop(now + 0.05);
    } else if (type === "click") {
      // Select sound (Selection)
      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(600, now);
      oscillator.frequency.exponentialRampToValueAtTime(300, now + 0.1);
      gainNode.gain.setValueAtTime(0.1, now);
      gainNode.gain.linearRampToValueAtTime(0.001, now + 0.1);
      oscillator.start(now);
      oscillator.stop(now + 0.15);
    } else if (type === "open") {
      // Power up / Open Details
      oscillator.type = "square";
      oscillator.frequency.setValueAtTime(220, now);
      oscillator.frequency.setValueAtTime(440, now + 0.1);
      oscillator.frequency.setValueAtTime(880, now + 0.2);
      gainNode.gain.setValueAtTime(0.05, now);
      gainNode.gain.linearRampToValueAtTime(0.001, now + 0.4);
      oscillator.start(now);
      oscillator.stop(now + 0.4);
    } else if (type === "search") {
      // Typing / Computer blip
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(1200, now);
      oscillator.frequency.linearRampToValueAtTime(800, now + 0.05);
      gainNode.gain.setValueAtTime(0.05, now);
      gainNode.gain.linearRampToValueAtTime(0.001, now + 0.05);
      oscillator.start(now);
      oscillator.stop(now + 0.05);
    } else if (type === "close") {
      // Power down / Close Details
      oscillator.type = "sawtooth";
      oscillator.frequency.setValueAtTime(400, now);
      oscillator.frequency.exponentialRampToValueAtTime(100, now + 0.2);
      gainNode.gain.setValueAtTime(0.05, now);
      gainNode.gain.linearRampToValueAtTime(0.001, now + 0.2);
      oscillator.start(now);
      oscillator.stop(now + 0.2);
    }
  }, []);

  const playCry = useCallback((url) => {
    if (!url) return;
    const audio = new Audio(url);
    audio.volume = 0.4;
    audio.play().catch((e) => console.error("Could not play cry:", e));
  }, []);

  return { playSound, playCry };
};
