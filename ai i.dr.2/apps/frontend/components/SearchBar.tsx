'use client';

import { useEffect, useState } from 'react';

const SpeechRecognition = typeof window !== 'undefined' ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition : null;

export function SearchBar() {
  const [query, setQuery] = useState('');
  const [listening, setListening] = useState(false);
  const [filter, setFilter] = useState({ genre: 'All', year: 'All' });

  useEffect(() => {
    if (!SpeechRecognition) return;
  }, []);

  const startVoiceSearch = () => {
    if (!SpeechRecognition) return;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.onstart = () => setListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      setListening(false);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognition.start();
  };

  return (
    <div className="rounded-[32px] border border-white/10 bg-[#0B0B0B]/90 p-5 shadow-neon backdrop-blur-2xl">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex-1">
          <label className="text-sm uppercase tracking-[0.3em] text-slate-400">Search anime</label>
          <div className="mt-3 flex items-center gap-3 rounded-3xl border border-white/10 bg-black/80 p-3">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by title, genre, or year"
              className="w-full bg-transparent text-white outline-none placeholder:text-slate-500"
            />
            <button type="button" onClick={startVoiceSearch} className="rounded-2xl bg-electric px-4 py-2 text-sm font-semibold text-black transition hover:brightness-110">
              {listening ? 'Listening…' : 'Voice'}
            </button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <select value={filter.genre} onChange={(event) => setFilter((current) => ({ ...current, genre: event.target.value }))} className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none">
            <option>All</option>
            <option>Cyberpunk</option>
            <option>Mecha</option>
            <option>Action</option>
            <option>Slice of Life</option>
          </select>
          <select value={filter.year} onChange={(event) => setFilter((current) => ({ ...current, year: event.target.value }))} className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none">
            <option>All</option>
            <option>2026</option>
            <option>2025</option>
            <option>2024</option>
            <option>2023</option>
          </select>
        </div>
      </div>

      <div className="mt-5 rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-400">
        <p>Instant filters and voice search deliver fast recommendations while keeping the UI feeling cinematic and polished.</p>
      </div>
    </div>
  );
}
