'use client'
import { motion } from 'framer-motion'
import { ScanSearch, PencilRuler, Rocket, BarChart3 } from 'lucide-react'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { staggerContainer, fadeUp } from '@/lib/design-tokens'

const STEPS = [
  {
    number: '01',
    icon: ScanSearch,
    title: 'Discovery Audit',
    desc: 'We map every manual workflow, bottleneck, and repetitive touch-point across your organisation to find the highest-ROI automation targets.',
    accent: 'text-indigo-400',
    border: 'border-indigo-500/20',
    bg: 'bg-indigo-500/8',
  },
  {
    number: '02',
    icon: PencilRuler,
    title: 'Agent Architecture',
    desc: 'Our engineers design the logic, decision trees, and integration map for each custom agent — reviewed and approved before a single line runs.',
    accent: 'text-violet-400',
    border: 'border-violet-500/20',
    bg: 'bg-violet-500/8',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Stack Deployment',
    desc: 'Agents are deployed directly into your existing tools — Slack, Shopify, Salesforce, your CRM — with zero downtime and no migration overhead.',
    accent: 'text-emerald-400',
    border: 'border-emerald-500/20',
    bg: 'bg-emerald-500/8',
  },
  {
    number: '04',
    icon: BarChart3,
    title: 'Monitor & Scale',
    desc: 'Every agent ships with a live performance dashboard. We tune, optimise, and expand scope quarterly — your Digital Employees improve with time.',
    accent: 'text-amber-400',
    border: 'border-amber-500/20',
    bg: 'bg-amber-500/8',
  },
]

export function Engine() {
  return (
    <section id="engine" className="section-padding px-4 sm:px-6 border-t border-white/5 relative z-10">
      {/* ambient */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-violet-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="max-w-2xl mb-20">
          <ScrollReveal>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 mb-4">
              The Architecture
            </p>
            <h2 className="font-heading text-4xl sm:text-5xl xl:text-6xl text-white leading-tight mb-5">
              How We Build<br />
              <span className="text-slate-400">Your Agent.</span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed">
              Four phases. Forty days. A fully operational AI system embedded in your stack.
            </p>
          </ScrollReveal>
        </div>

        {/* Steps */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {STEPS.map((step, idx) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.number}
                variants={fadeUp}
                className="glass-panel p-8 group hover:border-white/15 transition-colors duration-300"
              >
                {/* Icon */}
                <div className={`w-10 h-10 ${step.bg} border ${step.border} flex items-center justify-center mb-8`}>
                  <Icon className={`w-4.5 h-4.5 ${step.accent}`} />
                </div>

                <h3 className="font-heading text-xl text-white mb-3">{step.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{step.desc}</p>

                {/* Connector arrow — hidden on last */}
                {idx < STEPS.length - 1 && (
                  <div className="hidden xl:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-20 pointer-events-none">
                    {/* pure CSS, handled by grid gap */}
                  </div>
                )}
              </motion.div>
            )
          })}
        </motion.div>

        {/* Timeline bar */}
        <ScrollReveal delay={0.3} className="mt-12">
          <div className="glass-panel px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-slate-300 text-sm font-medium">Typical time to first live agent:</span>
              <span className="font-heading text-white text-xl">14 days</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-2.5 h-2.5 rounded-full bg-indigo-400 animate-pulse" />
              <span className="text-slate-300 text-sm font-medium">Full stack deployment:</span>
              <span className="font-heading text-white text-xl">40 days</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-slate-300 text-sm font-medium">Average monthly hours saved:</span>
              <span className="font-heading text-white text-xl">120+</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
