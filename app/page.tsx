import { Nav }       from '@/components/layout/Nav'
import { Footer }    from '@/components/layout/Footer'
import { Hero }      from '@/components/sections/Hero'
import { Workflows } from '@/components/sections/Workflows'
import { Engine }    from '@/components/sections/Engine'
import { CTA }       from '@/components/sections/CTA'

export default function HomePage() {
  return (
    <>
      <Nav />

      <main className="relative min-h-screen overflow-hidden">
        {/* Blueprint grid — full page */}
        <div className="fixed inset-0 blueprint-grid z-0 opacity-50 pointer-events-none" />

        <div className="relative z-10">
          <Hero />
          <Workflows />
          <Engine />
          <CTA />
        </div>
      </main>

      <Footer />
    </>
  )
}
