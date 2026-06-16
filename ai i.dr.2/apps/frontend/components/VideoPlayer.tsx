'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const qualityOptions = ['1080p', '720p', '480p'];

export function VideoPlayer() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [quality, setQuality] = useState('1080p');
  const [showSkip, setShowSkip] = useState(false);
  const [progress, setProgress] = useState(0);
  const [autoNext, setAutoNext] = useState(true);

  const sourceUrl = useMemo(() => '/videos/demo.mp4', []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      setProgress((video.currentTime / video.duration) * 100);
      setShowSkip(video.currentTime > 15 && video.currentTime < 90);
      if (video.currentTime >= video.duration - 1 && autoNext) {
        video.currentTime = 0;
        video.pause();
        setIsPlaying(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!video) return;
      switch (event.key.toLowerCase()) {
        case 'f':
          video.requestFullscreen?.();
          break;
        case 'm':
          setMuted((current) => !current);
          break;
        case ' ': {
          event.preventDefault();
          if (video.paused) {
            video.play();
            setIsPlaying(true);
          } else {
            video.pause();
            setIsPlaying(false);
          }
          break;
        }
      }
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [autoNext]);

  return (
    <div className="space-y-5 rounded-[32px] border border-white/10 bg-[#111111]/95 p-5 shadow-neon backdrop-blur-2xl">
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-black/90">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,174,239,0.15),transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(255,26,26,0.16),transparent_25%)]" />
        <video
          ref={videoRef}
          src={sourceUrl}
          className="h-[360px] w-full object-cover"
          onClick={() => {
            const video = videoRef.current;
            if (!video) return;
            if (video.paused) {
              video.play();
              setIsPlaying(true);
            } else {
              video.pause();
              setIsPlaying(false);
            }
          }}
          muted={muted}
          playbackRate={speed}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <button className="rounded-full border border-white/20 bg-black/70 px-5 py-3 text-sm uppercase tracking-[0.25em] text-white transition hover:bg-crimson/90" onClick={() => {
            const video = videoRef.current;
            if (!video) return;
            if (video.paused) {
              video.play();
              setIsPlaying(true);
            } else {
              video.pause();
              setIsPlaying(false);
            }
          }}>
            {isPlaying ? 'Pause' : 'Play'}
          </button>
        </div>
        {showSkip ? (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute right-5 top-5 rounded-full bg-crimson/90 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white shadow-neon"
            onClick={() => {
              const video = videoRef.current;
              if (video) {
                video.currentTime = Math.min(video.duration, video.currentTime + 65);
              }
            }}
          >
            Skip Intro
          </motion.button>
        ) : null}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Playback</p>
          <button className="mt-3 rounded-2xl bg-electric/15 px-4 py-2 text-sm text-electric" onClick={() => setMuted((current) => !current)}>{muted ? 'Unmute' : 'Mute'}</button>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Speed</p>
          <div className="mt-3 flex gap-2">
            {[0.75, 1, 1.25, 1.5].map((value) => (
              <button key={value} onClick={() => setSpeed(value)} className={`rounded-2xl px-3 py-2 text-sm transition ${speed === value ? 'bg-crimson text-white' : 'bg-white/5 text-slate-200'}`}>
                {value}x
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Quality</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {qualityOptions.map((option) => (
              <button key={option} onClick={() => setQuality(option)} className={`rounded-2xl px-3 py-2 text-sm transition ${quality === option ? 'bg-pistachio text-black' : 'bg-white/5 text-slate-200'}`}>
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-2 rounded-3xl border border-white/10 bg-[#111111]/90 p-4">
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-electric" style={{ width: `${progress}%` }} />
        </div>
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-500">
          <span>{Math.round(progress)}% complete</span>
          <span>{autoNext ? 'Auto-Next enabled' : 'Auto-Next disabled'}</span>
        </div>
      </div>
    </div>
  );
}
