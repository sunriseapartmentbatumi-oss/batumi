"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";

export function AmbientMusic({ locale }: { locale: Locale }) {
  const player = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const en = (locale !== "pl" && locale !== "ru");

  const play = useCallback(async () => {
    const audio = player.current;
    if (!audio || Array.from(document.querySelectorAll("video")).some((video) => !video.paused)) return;
    setFailed(false);
    if (audio.error) audio.load();
    try {
      await audio.play();
    } catch (error) {
      if (error instanceof DOMException && (error.name === "NotAllowedError" || error.name === "AbortError")) return;
      if (player.current === audio) setFailed(true);
    }
  }, []);

  useEffect(() => {
    const audio = player.current;
    let awaitingInitialPlayback = true;
    const pauseForVideo = (event: Event) => {
      if (event.target instanceof HTMLVideoElement) audio?.pause();
    };
    const handleVisibility = () => {
      if (document.hidden) {
        audio?.pause();
      } else if (awaitingInitialPlayback) {
        awaitingInitialPlayback = false;
        void play();
      }
    };
    document.addEventListener("play", pauseForVideo, true);
    document.addEventListener("visibilitychange", handleVisibility);
    handleVisibility();
    return () => {
      audio?.pause();
      document.removeEventListener("play", pauseForVideo, true);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [play]);

  function toggle() {
    const audio = player.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    void play();
  }

  const label = playing
    ? (locale === "ru" ? "Выключить звуки набережной" : en ? "Turn off promenade sounds" : "Wyłącz dźwięki bulwaru")
    : (locale === "ru" ? "Включить звуки набережной" : en ? "Play promenade sounds" : "Włącz dźwięki bulwaru");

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
      <button type="button" className="hero-music" onClick={toggle}>{label}</button>
      {failed && <span role="status">{locale === "ru" ? "Аудио набережной недоступно." : en ? "The promenade audio is unavailable." : "Dźwięki bulwaru są chwilowo niedostępne."}</span>}
    </div>
  );
}
