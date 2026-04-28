'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle2 } from 'lucide-react'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { staggerContainer, fadeUp } from '@/lib/design-tokens'

const BOTTLENECKS = [
  'Invoice & finance ops',
  'SEO & content production',
  'Lead qualification',
  'Customer support',
  'Data entry & CRM sync',
  'Report generation',
]

export function CTA() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '', email: '', company: '', bottleneck: '', message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const inputClass =
    'w-full bg-white/[0.04] border border-white/10 px-4 py-3.5 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:border-indigo-500/60 focus:bg-white/[0.06] transition-all duration-200'

  return (
    <section id="inquire" className="section-padding px-4 sm:px-6 border-t border-white/5 relative z-10 overflow-hidden">
      {/* Indigo flood behind */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-indigo-950/40 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/8 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Headline */}
        <div className="text-center mb-16">
          <ScrollReveal>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 mb-4">
              Inquire
            </p>
            <h2 className="font-heading text-5xl sm:text-6xl xl:text-8xl text-white leading-none tracking-tighter mb-6">
              Your Next<br />
              Employee is a{' '}
              <span className="text-gradient-indigo italic">Script.</span>
            </h2>
            <p className="text-slate-300 text-lg max-w-xl mx-auto">
              Book a free 30-minute workflow audit. We&apos;ll identify your biggest bottleneck
              and design an agent spec — no commitment required.
            </p>
          </ScrollReveal>
        </div>

        {/* Form + aside */}
        <div className="grid lg:grid-cols-5 gap-8 max-w-5xl mx-auto">

          {/* Left selling points */}
          <ScrollReveal className="lg:col-span-2" variant="slideInLeft">
            <div className="space-y-5 lg:pt-4">
              {[
                { title: 'Free audit', desc: '30-min discovery call, no cost.' },
                { title: '14-day first agent', desc: 'Live and processing in two weeks.' },
                { title: 'No lock-in', desc: 'Month-to-month. Cancel any time.' },
                { title: 'White-glove setup', desc: 'We handle all integrations ourselves.' },
              ].map(({ title, desc }) => (
                <div key={title} className="flex gap-4">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white font-semibold text-sm">{title}</div>
                    <div className="text-slate-400 text-xs mt-0.5">{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal className="lg:col-span-3" variant="slideInRight">
            <div className="glass-panel rounded-none p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10"
                >
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
                  <h3 className="font-heading text-2xl text-white mb-2">Request received.</h3>
                  <p className="text-slate-300 text-sm">
                    We&apos;ll reach out within one business day to confirm your audit slot.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  onSubmit={handleSubmit}
                  variants={staggerContainer}
                  initial="hidden"
                  animate="visible"
                  className="space-y-4"
                >
                  <motion.div variants={fadeUp} className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">
                        Full name
                      </label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Jane Smith"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">
                        Work email
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="jane@company.com"
                        className={inputClass}
                      />
                    </div>
                  </motion.div>

                  <motion.div variants={fadeUp}>
                    <label className="block text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">
                      Company
                    </label>
                    <input
                      required
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Acme Corp"
                      className={inputClass}
                    />
                  </motion.div>

                  <motion.div variants={fadeUp}>
                    <label className="block text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">
                      Biggest bottleneck
                    </label>
                    <select
                      value={form.bottleneck}
                      onChange={(e) => setForm({ ...form, bottleneck: e.target.value })}
                      className={inputClass + ' cursor-pointer'}
                    >
                      <option value="" className="bg-[#0a0c14]">Select one...</option>
                      {BOTTLENECKS.map((b) => (
                        <option key={b} value={b} className="bg-[#0a0c14]">{b}</option>
                      ))}
                    </select>
                  </motion.div>

                  <motion.div variants={fadeUp}>
                    <label className="block text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mb-2">
                      Tell us more (optional)
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Describe the workflow you want automated..."
                      className={inputClass + ' resize-none'}
                    />
                  </motion.div>

                  <motion.div variants={fadeUp}>
                    <button
                      type="submit"
                      className="w-full group flex items-center justify-center gap-3 px-8 py-4 bg-indigo-600 text-white font-black text-[11px] uppercase tracking-[0.18em] hover:bg-indigo-500 transition-all duration-200"
                    >
                      Request Free Audit
                      <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                    <p className="text-center text-slate-500 text-[10px] mt-3 tracking-wide">
                      No credit card. No obligation. Just a conversation.
                    </p>
                  </motion.div>
                </motion.form>
              )}
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom decorative rings */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none opacity-[0.04]">
          <div className="w-[600px] h-[600px] rounded-full border border-white" />
        </div>
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 pointer-events-none opacity-[0.03]">
          <div className="w-[900px] h-[900px] rounded-full border border-white" />
        </div>
      </div>
    </section>
  )
}
