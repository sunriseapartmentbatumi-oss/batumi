"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";

// Original procedural ambient: no recording, download, analytics or autoplay.
export function AmbientMusic({ locale }: { locale: Locale }) {
  const context = useRef<AudioContext | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const en = locale === "en";

  const stop = () => {
    if (timer.current !== null) clearInterval(timer.current);
    timer.current = null;
    const old = context.current;
    context.current = null;
    if (old) void old.close().catch(() => {});
    setPlaying(false);
  };

  useEffect(() => {
    const pauseForVideo = (event: Event) => {
      if (event.target instanceof HTMLVideoElement) stop();
    };
    const pauseWhenHidden = () => { if (document.hidden) stop(); };
    document.addEventListener("play", pauseForVideo, true);
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => {
      document.removeEventListener("play", pauseForVideo, true);
      document.removeEventListener("visibilitychange", pauseWhenHidden);
      if (timer.current !== null) clearInterval(timer.current);
      if (context.current) void context.current.close().catch(() => {});
    };
  }, []);

  const toggle = async () => {
    if (context.current) { stop(); return; }
    if (Array.from(document.querySelectorAll("video")).some((video) => !video.paused)) return;
    setFailed(false);
    try {
      const audio = new AudioContext();
      context.current = audio;
      await audio.resume();
      if (context.current !== audio) return;
      const master = audio.createGain();
      master.gain.value = 0.12;
      master.connect(audio.destination);
      let phrase = 0;
      const chords = [[48, 55, 60, 64, 67], [45, 52, 57, 60, 64], [41, 48, 53, 57, 60], [43, 50, 55, 59, 62]];
      const schedule = () => {
        const chord = chords[phrase++ % chords.length];
        chord.forEach((note, index) => {
          const start = audio.currentTime + 0.05 + index * 0.7;
          const voice = audio.createOscillator();
          const envelope = audio.createGain();
          voice.type = "sine";
          voice.frequency.value = 440 * 2 ** ((note - 69) / 12);
          envelope.gain.setValueAtTime(0, start);
          envelope.gain.linearRampToValueAtTime(0.18, start + 0.3);
          envelope.gain.exponentialRampToValueAtTime(0.001, start + 7);
          voice.connect(envelope);
          envelope.connect(master);
          voice.start(start);
          voice.stop(start + 7.1);
          voice.onended = () => { voice.disconnect(); envelope.disconnect(); };
        });
      };
      schedule();
      timer.current = setInterval(schedule, 8000);
      setPlaying(true);
    } catch { stop(); setFailed(true); }
  };

  return <div className="ambient-music">
    <button type="button" className="hero-music" aria-pressed={playing} onClick={() => void toggle()}>
      {playing ? (en ? "Turn music off" : "Wyłącz muzykę") : (en ? "Turn music on" : "Włącz muzykę")}
    </button>
    {failed && <span role="status">{en ? "Audio is unavailable in this browser." : "Dźwięk jest niedostępny w tej przeglądarce."}</span>}
  </div>;
}
