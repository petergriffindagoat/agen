'use client'
import { motion } from 'framer-motion'
import { AnimatedCounter } from '@/components/ui/AnimatedCounter'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { staggerContainer, fadeUp } from '@/lib/design-tokens'

const STATS = [
  {
    to: 4200,
    suffix: '+',
    label: 'Tasks automated daily',
    sub: 'Across all active agents',
    color: 'text-indigo-400',
    bar: 'bg-indigo-500',
    pct: 82,
  },
  {
    to: 340,
    suffix: '%',
    label: 'Average client ROI',
    sub: 'First 6 months',
    color: 'text-emerald-400',
    bar: 'bg-emerald-500',
    pct: 68,
  },
  {
    to: 2000,
    suffix: '+',
    label: 'Native integrations',
    sub: 'No custom dev required',
    color: 'text-violet-400',
    bar: 'bg-violet-500',
    pct: 100,
  },
  {
    to: 98,
    suffix: '%',
    label: 'Client retention rate',
    sub: 'Over 24-month cohorts',
    color: 'text-amber-400',
    bar: 'bg-amber-500',
    pct: 98,
  },
]

export function Metrics() {
  return (
    <section id="metrics" className="section-padding px-4 sm:px-6 border-t border-white/5 relative z-10">
      {/* Ambient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-indigo-600/6 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="text-center mb-20">
          <ScrollReveal>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 mb-4">
              Performance Metrics
            </p>
            <h2 className="font-heading text-4xl sm:text-5xl xl:text-6xl text-white leading-tight">
              Numbers Don&apos;t<br />
              <span className="text-slate-400">Lie to Clients.</span>
            </h2>
          </ScrollReveal>
        </div>

        {/* Stat cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-16"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="glass-panel p-8 group hover:border-white/15 transition-colors duration-300"
            >
              <div className={`font-heading text-5xl xl:text-6xl mb-2 ${stat.color}`}>
                <AnimatedCounter to={stat.to} suffix={stat.suffix} duration={2.2} />
              </div>
              <div className="text-white font-semibold text-base mb-1">{stat.label}</div>
              <div className="text-slate-500 text-xs">{stat.sub}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Error rate highlight */}
        <ScrollReveal>
          <div className="glass-panel p-10 flex flex-col md:flex-row items-center gap-10 md:gap-16 overflow-hidden relative">
            {/* BG decoration */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/5 rounded-full blur-[80px]" />
            </div>

            <div className="relative text-center md:text-left">
              <div className="font-heading text-7xl xl:text-8xl text-emerald-400 leading-none">
                &lt;<AnimatedCounter to={1} suffix="%" decimals={2} duration={1.5} />
              </div>
              <div className="text-white text-xl font-semibold mt-2">Global error rate</div>
              <div className="text-slate-400 text-sm mt-1">Across 4M+ tasks processed</div>
            </div>

            <div className="relative flex-1 space-y-5">
              {[
                { label: 'Invoice reconciliation accuracy', pct: 99.97 },
                { label: 'CRM sync precision',             pct: 99.91 },
                { label: 'Content scheduling reliability', pct: 99.86 },
              ].map(({ label, pct }) => (
                <div key={label} className="flex items-center justify-between border-b border-white/5 pb-5 last:border-0 last:pb-0">
                  <span className="text-slate-300 text-sm">{label}</span>
                  <span className="text-emerald-400 font-bold text-sm ml-4 shrink-0">{pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
