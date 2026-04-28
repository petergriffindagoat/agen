import { Workflow } from 'lucide-react'

const LINKS = [
  { label: 'Twitter / X',      href: '#' },
  { label: 'LinkedIn',         href: '#' },
  { label: 'Privacy Protocol', href: '#' },
  { label: 'Status: Live',     href: '#' },
]

export function Footer() {
  return (
    <footer className="px-6 py-10 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
            <Workflow className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-heading text-base uppercase tracking-tight">
            AgentForge<span className="text-indigo-400">.</span>
          </span>
          <span className="text-slate-600 text-[10px] font-bold uppercase tracking-widest ml-2">
            © 2025
          </span>
        </div>

        <nav className="flex flex-wrap justify-center gap-8">
          {LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500 hover:text-white transition-colors"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
