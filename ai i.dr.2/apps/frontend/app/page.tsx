import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { VideoPlayer } from '../components/VideoPlayer';
import { SearchBar } from '../components/SearchBar';

const WebGLParticles = dynamic(() => import('../components/WebGLParticles'), { ssr: false });

const featuredAnime = [
  { title: 'NEON SAGA', subtitle: 'Bento cyber dreams', image: '/placeholder-1.jpg' },
  { title: 'AKIRA RISING', subtitle: 'vaporwave horizon', image: '/placeholder-2.jpg' },
  { title: 'SYNTH SHADOWS', subtitle: 'pulse city rebellion', image: '/placeholder-3.jpg' }
];

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-ink text-white">
      <WebGLParticles />
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-10">
        <header className="mb-10 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 shadow-neon backdrop-blur-xl">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-electric">AKAI STREAM</p>
              <h1 className="mt-3 text-5xl font-semibold tracking-tight text-white">Next-generation anime streaming in cyberpunk style.</h1>
              <p className="mt-4 max-w-2xl text-lg text-slate-300">Glassmorphism menus, neon gradients, and cinematic navigation powered by WebGL, Framer Motion, and immersive UI interactions.</p>
            </div>
            <div className="space-y-3 text-right">
              <span className="block rounded-full bg-crimson/10 px-4 py-2 text-sm text-crimson">Premium beta launch</span>
              <span className="block rounded-full bg-electric/10 px-4 py-2 text-sm text-electric">Live anime engine</span>
            </div>
          </div>
          <SearchBar />
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="rounded-[32px] border border-white/10 bg-[#0A0A0A]/90 p-6 shadow-neon backdrop-blur-2xl">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-pistachio">Featured episode</p>
                <h2 className="mt-2 text-3xl font-semibold text-white">Midnight Runner</h2>
              </div>
              <span className="rounded-full bg-crimson/10 px-4 py-2 text-sm text-crimson">Auto-Next</span>
            </div>
            <VideoPlayer />
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="grid gap-5 rounded-[32px] border border-white/10 bg-[#080808]/90 p-6 shadow-neon backdrop-blur-2xl">
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.3em] text-electric">Recommended for you</p>
              <h3 className="text-2xl font-semibold text-white">Bento Grid Picks</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {featuredAnime.map((item) => (
                <article key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:border-crimson/30">
                  <div className="h-40 rounded-3xl bg-slate-800/80 p-4 text-white">{item.title}</div>
                  <p className="mt-4 text-sm text-slate-300">{item.subtitle}</p>
                </article>
              ))}
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
