"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";

export function AmbientMusic({ locale }: { locale: Locale }) {
  const player = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const en = locale === "en";

  useEffect(() => {
    const audio = player.current;
    const pauseForVideo = (event: Event) => {
      if (event.target instanceof HTMLVideoElement) audio?.pause();
    };
    const pauseWhenHidden = () => {
      if (document.hidden) audio?.pause();
    };
    document.addEventListener("play", pauseForVideo, true);
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => {
      audio?.pause();
      document.removeEventListener("play", pauseForVideo, true);
      document.removeEventListener("visibilitychange", pauseWhenHidden);
    };
  }, []);

  async function toggle() {
    const audio = player.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    if (Array.from(document.querySelectorAll("video")).some((video) => !video.paused)) return;
    setFailed(false);
    if (audio.error) audio.load();
    try {
      await audio.play();
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      if (player.current === audio) setFailed(true);
    }
  }

  const label = playing
    ? (en ? "Pause promenade sounds" : "Wycisz dźwięki bulwaru")
    : (en ? "Play promenade sounds" : "Włącz dźwięki bulwaru");

  return (
    <div className="ambient-music">
      <audio
        ref={player}
        src="/audio/dzwieki-bulwaru.mp3"
        preload="none"
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setPlaying(false);
          setFailed(true);
        }}
      />
      <button type="button" className="hero-music" onClick={() => void toggle()}>{label}</button>
      {failed && <span role="status">{en ? "The promenade audio is unavailable." : "Dźwięki bulwaru są chwilowo niedostępne."}</span>}
    </div>
  );
}
