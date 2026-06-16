import { motion } from 'framer-motion';

const metrics = [
  { label: 'Active Streams', value: '342K' },
  { label: 'New Users', value: '8.9K' },
  { label: 'Server Load', value: '67%' },
  { label: 'Audit Events', value: '12.3K' }
];

export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-ink px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="rounded-[32px] border border-white/10 bg-[#101010]/90 p-8 shadow-neon backdrop-blur-2xl">
          <p className="text-sm uppercase tracking-[0.3em] text-electric">Owner console</p>
          <h1 className="mt-4 text-4xl font-semibold text-white">AKIRA Admin 927</h1>
          <p className="mt-2 max-w-2xl text-slate-300">Exclusive owner-only access to analytics, content publishing, and RBAC controls.</p>
        </section>

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <motion.div key={metric.label} whileHover={{ y: -4 }} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-neon backdrop-blur-xl">
              <p className="text-sm uppercase tracking-[0.3em] text-pistachio">{metric.label}</p>
              <p className="mt-4 text-3xl font-semibold text-white">{metric.value}</p>
            </motion.div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <article className="rounded-3xl border border-white/10 bg-[#0B0B0B]/90 p-6 shadow-neon backdrop-blur-xl">
            <h2 className="text-xl font-semibold text-white">Content Manager</h2>
            <p className="mt-3 text-slate-300">Create a new anime property, edit seasons, and stage episodes for next-gen releases.</p>
          </article>
          <article className="rounded-3xl border border-white/10 bg-[#0B0B0B]/90 p-6 shadow-neon backdrop-blur-xl">
            <h2 className="text-xl font-semibold text-white">User RBAC</h2>
            <p className="mt-3 text-slate-300">Approve admins, revoke access, and verify owner-only operations with secure tokens.</p>
          </article>
          <article className="rounded-3xl border border-white/10 bg-[#0B0B0B]/90 p-6 shadow-neon backdrop-blur-xl">
            <h2 className="text-xl font-semibold text-white">Audit Stream</h2>
            <p className="mt-3 text-slate-300">Inspect sensitive admin actions, POST/PATCH/DELETE events, and real-time event logs.</p>
          </article>
        </section>
      </div>
    </main>
  );
}
