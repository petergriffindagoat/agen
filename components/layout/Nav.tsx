'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Workflow, Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Expertise',  href: '#expertise' },
  { label: 'The Engine', href: '#engine' },
  { label: 'Inquire',    href: '#inquire' },
]

export function Nav() {
  const [scrolled,       setScrolled]       = useState(false)
  const [activeSection,  setActiveSection]  = useState('')
  const [mobileOpen,     setMobileOpen]     = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id)
        })
      },
      { rootMargin: '-35% 0px -35% 0px' }
    )
    NAV_ITEMS.forEach(({ href }) => {
      const el = document.querySelector(href)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMobileOpen(false)
  }

  return (
    <>
      <motion.nav
        className="fixed w-full z-[100] top-0 pt-5 px-4 sm:px-6"
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.19, 1, 0.22, 1] }}
      >
        <div
          className={`max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-7 py-3.5 transition-all duration-500 ${
            scrolled
              ? 'bg-[#050608]/95 border border-white/10 backdrop-blur-2xl shadow-2xl shadow-black/60'
              : 'glass-panel'
          }`}
        >
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            className="flex items-center gap-3 group"
          >
            <div className="w-9 h-9 bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/30 group-hover:shadow-indigo-500/50 transition-shadow">
              <Workflow className="w-5 h-5 text-white" />
            </div>
            <span className="font-heading text-xl tracking-tight uppercase text-white">
              AgentForge<span className="text-indigo-400">.</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-10">
            {NAV_ITEMS.map(({ label, href }) => {
              const id = href.slice(1)
              const active = activeSection === id
              return (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => scrollTo(e, href)}
                  className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors relative group ${
                    active ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {label}
                  <span
                    className={`absolute -bottom-1 left-0 h-[1.5px] bg-indigo-500 transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              )
            })}
          </div>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#inquire"
              onClick={(e) => scrollTo(e, '#inquire')}
              className="hidden lg:block px-5 py-2.5 bg-white text-slate-900 text-[10px] font-black uppercase tracking-[0.2em] hover:bg-indigo-500 hover:text-white transition-all duration-200"
            >
              Start Audit
            </a>
            <button
              className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.19, 1, 0.22, 1] }}
            className="fixed top-[4.5rem] left-4 right-4 z-[99] bg-[#0a0c14]/97 border border-white/10 backdrop-blur-2xl p-6 shadow-2xl shadow-black/50"
          >
            {NAV_ITEMS.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={(e) => scrollTo(e, href)}
                className="block py-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 hover:text-white border-b border-white/5 last:border-0 transition-colors"
              >
                {label}
              </a>
            ))}
            <a
              href="#inquire"
              onClick={(e) => scrollTo(e, '#inquire')}
              className="mt-5 block text-center px-5 py-3.5 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-[0.2em] hover:bg-indigo-500 transition-colors"
            >
              Start Audit
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
