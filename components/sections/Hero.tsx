'use client'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { PipelineDiagram } from '@/components/pipeline/PipelineDiagram'
import { fadeUp, staggerContainer } from '@/lib/design-tokens'

function scrollTo(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-32 pb-20 px-4 sm:px-6 overflow-hidden">
      {/* Ambient radial gradient */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-indigo-600/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-violet-600/6 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">

          {/* LEFT — Text block */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2.5 px-4 py-2 glass-panel border border-white/10 mb-8" style={{ borderRadius: 0 }}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
              </span>
              <span className="text-slate-300 text-[10px] font-black uppercase tracking-[0.25em]">
                Autonomous Enterprise Protocols
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="font-heading text-5xl sm:text-6xl xl:text-7xl leading-[0.92] tracking-tighter mb-7"
            >
              Precision<br />
              <span className="text-gradient-indigo italic">Workflows.</span><br />
              <span className="text-slate-300">Built to Scale.</span>
            </motion.h1>

            {/* Sub */}
            <motion.p
              variants={fadeUp}
              className="text-slate-300 text-lg sm:text-xl leading-relaxed max-w-lg mb-12"
            >
              We architect <span className="text-white font-semibold">Digital Employees</span> that live
              inside your stack — custom AI agents for high-stakes SMB operations that never sleep,
              never err, never stop.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollTo('#inquire')}
                className="group flex items-center gap-3 px-8 py-4 bg-white text-slate-900 font-black text-[11px] uppercase tracking-[0.18em] hover:bg-indigo-500 hover:text-white transition-all duration-200"
              >
                Deploy Workflow
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => scrollTo('#metrics')}
                className="flex items-center gap-3 px-8 py-4 glass-panel border border-white/10 text-white font-black text-[11px] uppercase tracking-[0.18em] hover:bg-white/5 transition-all duration-200"
              >
                View Metrics
              </button>
            </motion.div>

          </motion.div>

          {/* RIGHT — Pipeline */}
          <div className="w-full lg:pl-4">
            <PipelineDiagram />
          </div>
        </div>
      </div>
    </section>
  )
}
