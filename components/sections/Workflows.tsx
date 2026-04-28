'use client'
import { motion } from 'framer-motion'
import { Globe, FileText, Database, Layers, Zap, ArrowRight, Search } from 'lucide-react'
import { GlassPanel } from '@/components/ui/GlassPanel'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { staggerContainer, fadeUp } from '@/lib/design-tokens'

const INTEGRATIONS = [
  'Slack', 'Shopify', 'Salesforce', 'HubSpot',
  'Notion', 'Stripe', 'Airtable', 'Zapier',
]

export function Workflows() {
  return (
    <section id="expertise" className="section-padding px-4 sm:px-6 border-t border-white/5 relative z-10">
      {/* Ambient */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className="mb-20">
          <ScrollReveal>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 mb-4">
              Execution Specialists
            </p>
            <h2 className="font-heading text-4xl sm:text-5xl xl:text-6xl text-white leading-tight">
              Workflows that<br />
              <span className="text-slate-400">Replace Headcount.</span>
            </h2>
          </ScrollReveal>
        </div>

        {/* Bento grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-12 gap-5"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >

          {/* SEO Keyword Architect — wide */}
          <motion.div variants={fadeUp} className="md:col-span-7">
            <GlassPanel className="p-10 group relative overflow-hidden h-full">
              {/* BG icon */}
              <Search className="absolute top-6 right-6 w-28 h-28 text-white opacity-[0.04] group-hover:opacity-[0.08] transition-opacity duration-500" />

              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-9 h-9 bg-indigo-500/15 flex items-center justify-center border border-indigo-500/25">
                    <Globe className="w-4.5 h-4.5 text-indigo-400" />
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-[0.25em] text-indigo-400">
                    Agency Specialization
                  </span>
                </div>

                <h3 className="font-heading text-3xl text-white mb-4">
                  SEO Keyword Architect
                </h3>
                <p className="text-slate-300 text-base leading-relaxed mb-8 flex-1">
                  Deep-crawls competitors, extracts semantic gaps, and generates a data-backed
                  12-month content roadmap. Built for SEO agencies managing 20+ clients simultaneously.
                </p>

                <div className="flex flex-wrap gap-3 mb-6">
                  {['Competitor Mining', 'Semantic Clustering', 'Auto-Reporting'].map((tag) => (
                    <span key={tag} className="px-3.5 py-1.5 bg-white/5 border border-white/10 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-indigo-400 text-[10px] font-black uppercase tracking-widest group-hover:gap-3 transition-all">
                  Explore agent <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </GlassPanel>
          </motion.div>

          {/* Financial Lifecycle — narrow tall */}
          <motion.div variants={fadeUp} className="md:col-span-5">
            <GlassPanel className="p-9 group h-full flex flex-col">
              <div className="w-11 h-11 bg-emerald-500/10 flex items-center justify-center mb-8 border border-emerald-500/20 group-hover:bg-emerald-500 group-hover:border-emerald-400 transition-all duration-300">
                <FileText className="w-5 h-5 text-emerald-400 group-hover:text-white transition-colors" />
              </div>

              <h3 className="font-heading text-2xl text-white mb-3">
                Financial Lifecycle
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed flex-1">
                From email receipt to CRM entry. Our agents reconcile, flag discrepancies,
                and trigger payments with zero human intervention — end to end.
              </p>

              <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                <span className="text-emerald-400 text-[9px] font-black tracking-[0.2em] uppercase">End-to-end. Zero intervention.</span>
                <ArrowRight className="w-5 h-5 text-slate-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </div>
            </GlassPanel>
          </motion.div>

          {/* Content Planner */}
          <motion.div variants={fadeUp} className="md:col-span-4">
            <GlassPanel className="p-9 group h-full flex flex-col">
              <div className="w-11 h-11 bg-amber-500/10 flex items-center justify-center mb-8 border border-amber-500/20">
                <Database className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="font-heading text-2xl text-white mb-3">
                Content Planner
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed flex-1">
                Monitors social trends and internal wikis to maintain an ever-green content
                queue across five platforms — automatically scheduled and briefed.
              </p>
              <div className="mt-6 pt-5 border-t border-white/5">
                <span className="text-amber-400 text-[9px] font-black tracking-widest uppercase">5 Platforms</span>
              </div>
            </GlassPanel>
          </motion.div>

          {/* Lead Qualifier */}
          <motion.div variants={fadeUp} className="md:col-span-4">
            <GlassPanel className="p-9 group h-full flex flex-col">
              <div className="w-11 h-11 bg-violet-500/10 flex items-center justify-center mb-8 border border-violet-500/20">
                <Zap className="w-5 h-5 text-violet-400" />
              </div>
              <h3 className="font-heading text-2xl text-white mb-3">
                Lead Qualifier
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed flex-1">
                Scores inbound leads in real-time using 40+ signals, routes hot prospects
                to sales and cold leads to nurture — never miss a conversion window.
              </p>
              <div className="mt-6 pt-5 border-t border-white/5">
                <span className="text-violet-400 text-[9px] font-black tracking-widest uppercase">40+ Signals</span>
              </div>
            </GlassPanel>
          </motion.div>

          {/* Integrations */}
          <motion.div variants={fadeUp} className="md:col-span-4">
            <GlassPanel className="p-9 group h-full flex flex-col">
              <div className="w-11 h-11 bg-sky-500/10 flex items-center justify-center mb-8 border border-sky-500/20">
                <Layers className="w-5 h-5 text-sky-400" />
              </div>
              <h3 className="font-heading text-xl text-white mb-3">
                2,000+ Native Bridges
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6 flex-1">
                Plug into your entire ecosystem — no custom dev required.
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                {INTEGRATIONS.map((name) => (
                  <span key={name} className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500">
                    {name}
                  </span>
                ))}
              </div>
            </GlassPanel>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}
