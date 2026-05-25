"use client"

import { useState } from "react"
import Image from "next/image"
import { ScratchReveal } from "@/components/scratch-reveal"

export default function Page() {
  return (
    <main className="relative w-full overflow-x-hidden bg-[#070504]">
      {/* Subtle ambient glow */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(212, 175, 55, 0.06) 0%, transparent 50%), radial-gradient(ellipse at bottom, rgba(212, 175, 55, 0.04) 0%, transparent 60%)",
        }}
      />

      <Hero />
      <Portrait />
      <Tribute />
      <ScratchSection />
      <Memories />
      <Finale />
      <Footer />

      <style jsx global>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </main>
  )
}

function Hero() {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 z-10">
      <div className="relative max-w-3xl text-center space-y-12">
        <div
          className="text-amber-200/40 text-[10px] uppercase tracking-[0.7em] opacity-0"
          style={{ animation: "fadeIn 1.6s ease-out 0.3s forwards" }}
        >
          A tribute · 21 May 2026
        </div>

        <h1
          className="font-serif text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.1] gold-gradient-text text-balance opacity-0"
          style={{ animation: "fadeUp 1.6s ease-out 0.9s forwards" }}
        >
          Belated Happy Birthday,
          <br />
          <span className="italic font-normal">Srinivas Sir</span>
        </h1>

        <div
          className="divider-line w-32 mx-auto opacity-0"
          style={{ animation: "fadeIn 1.6s ease-out 1.8s forwards" }}
        />

        <p
          className="font-serif italic text-lg md:text-xl text-amber-100/70 leading-relaxed max-w-xl mx-auto opacity-0 text-balance"
          style={{ animation: "fadeUp 1.6s ease-out 2.4s forwards" }}
        >
          Not every teacher becomes unforgettable — but some mentors leave a mark forever.
        </p>
      </div>

      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-amber-200/40 text-[10px] uppercase tracking-[0.5em] flex flex-col items-center gap-3 opacity-0"
        style={{ animation: "fadeIn 1.6s ease-out 3.4s forwards" }}
      >
        <span>Scroll</span>
        <span className="block w-px h-8 bg-gradient-to-b from-amber-300/50 to-transparent" />
      </div>
    </section>
  )
}

function Portrait() {
  return (
    <section className="relative w-full px-6 py-28 z-10">
      <div className="max-w-3xl mx-auto flex flex-col items-center gap-10 text-center">
        <div className="text-amber-200/50 text-[10px] uppercase tracking-[0.7em]">The Mentor</div>

        <div className="relative">
          <div className="absolute -inset-2 rounded-full border border-amber-300/15" />
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden bg-zinc-900 border border-amber-300/20">
            <Image
              src="/srinivas-sir.jpg"
              alt="Srinivas Sir, Founder of Code Simplified"
              fill
              sizes="(max-width: 768px) 320px, 384px"
              priority
              className="object-cover"
            />
          </div>
        </div>

        <div className="space-y-3 mt-2">
          <div className="font-serif text-3xl md:text-4xl text-amber-100">Srinivas</div>
          <div className="text-amber-200/60 text-[11px] uppercase tracking-[0.45em]">
            Founder · Code Simplified
          </div>
          <p className="font-sans text-amber-100/70 text-sm md:text-base max-w-md mx-auto leading-relaxed pt-2">
            Teaching Python the way it was meant to be — clear, real-world, and built for confidence.
          </p>
        </div>
      </div>
    </section>
  )
}

function Tribute() {
  const items = [
    {
      label: "01",
      title: "Real-time examples",
      body: "Code felt alive — taught with examples drawn from real projects, not textbooks.",
    },
    {
      label: "02",
      title: "Interview confidence",
      body: "Walking into interviews felt different — calmer, sharper, prepared.",
    },
    {
      label: "03",
      title: "Simplicity",
      body: "Complex ideas were never gatekept. You broke them down until they felt obvious.",
    },
    {
      label: "04",
      title: "Mentorship",
      body: "Beyond syntax, you shaped how we think about problems.",
    },
  ]

  return (
    <section className="relative w-full px-6 py-24 z-10">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 space-y-3">
          <div className="text-amber-200/50 text-[10px] uppercase tracking-[0.7em]">What you gave us</div>
          <h2 className="font-serif text-3xl md:text-5xl gold-gradient-text">More than lessons</h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {items.map((it) => (
            <article
              key={it.label}
              className="group relative rounded-2xl border border-amber-300/12 bg-amber-300/[0.02] hover:bg-amber-300/[0.04] p-7 transition-colors"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="font-mono text-amber-300/60 text-xs">{it.label}</span>
                <span className="block flex-1 h-px bg-amber-300/15" />
              </div>
              <h3 className="font-serif text-xl md:text-2xl text-amber-100 mb-3">{it.title}</h3>
              <p className="font-sans text-amber-100/65 text-sm md:text-base leading-relaxed">
                {it.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ScratchSection() {
  const [revealed, setRevealed] = useState(false)

  return (
    <section className="relative w-full px-6 py-28 z-10">
      <div className="max-w-2xl mx-auto text-center space-y-12">
        <div className="space-y-3">
          <div className="text-amber-200/50 text-[10px] uppercase tracking-[0.7em]">An interactive moment</div>
          <h2 className="font-serif text-3xl md:text-5xl gold-gradient-text">Scratch to reveal</h2>
          <p className="text-amber-100/60 text-sm md:text-base font-sans max-w-md mx-auto leading-relaxed">
            A small surprise hidden beneath the surface — just like the lessons that stayed with us.
          </p>
        </div>

        <ScratchReveal onRevealed={() => setRevealed(true)}>
          <RevealCard />
        </ScratchReveal>

        {revealed && (
          <div
            className="space-y-4 pt-6 opacity-0"
            style={{ animation: "fadeUp 1.4s ease-out 0.4s forwards" }}
          >
            <p className="font-serif italic text-lg md:text-xl text-amber-100/80">
              Thank you for making learning feel possible.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

function RevealCard() {
  return (
    <div className="text-center space-y-5">
      <div className="text-amber-300/70 text-[10px] uppercase tracking-[0.5em]">Happy Birthday</div>
      <div className="text-6xl">🎂</div>
      <h3 className="font-serif text-2xl md:text-3xl gold-gradient-text leading-tight text-balance">
        Wishing you a year of joy, health & even greater impact.
      </h3>
      <pre className="font-mono text-[11px] text-amber-200/60 bg-black/40 border border-amber-300/15 rounded-md p-3 mx-auto inline-block text-left">
        {`>>> wish("Srinivas Sir")
Happy Birthday!`}
      </pre>
    </div>
  )
}

function Memories() {
  const lines = [
    "Real-time examples that turned theory into practice.",
    "Confidence that walked us into every interview room.",
    "Code, made simpler.",
    "Guidance students remember long after the course ends.",
  ]

  return (
    <section className="relative w-full px-6 py-24 z-10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 space-y-3">
          <div className="text-amber-200/50 text-[10px] uppercase tracking-[0.7em]">Memories</div>
          <h2 className="font-serif text-3xl md:text-5xl gold-gradient-text">What we carry forward</h2>
        </div>

        <ul className="space-y-px">
          {lines.map((text, i) => (
            <MemoryRow key={i} index={i} text={text} />
          ))}
        </ul>
      </div>
    </section>
  )
}

function MemoryRow({ text, index }: { text: string; index: number }) {
  return (
    <li className="flex items-start gap-6 py-7 border-b border-amber-300/10">
      <span className="font-mono text-amber-300/40 text-xs pt-2 shrink-0 w-10">
        {String(index + 1).padStart(2, "0")}
      </span>
      <p className="font-serif text-xl md:text-3xl text-amber-100/85 leading-snug text-balance">
        {text}
      </p>
    </li>
  )
}

function Finale() {
  return (
    <section className="relative w-full px-6 py-32 z-10">
      <div className="max-w-3xl mx-auto text-center space-y-14">
        <p className="font-serif text-2xl md:text-4xl text-amber-100/80 leading-snug italic text-balance">
          Some mentors teach skills.
          <br />
          <span className="not-italic gold-gradient-text">Some mentors change journeys.</span>
        </p>

        <div>
          <div className="divider-line w-24 mx-auto mb-10" />
          <h3 className="font-serif text-4xl md:text-6xl gold-gradient-text leading-tight">
            Thank you, Srinivas Sir.
          </h3>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="relative w-full px-6 py-12 z-10 border-t border-amber-300/10">
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex justify-center mb-4">
          <div className="h-px w-16 bg-gradient-to-r from-transparent via-amber-300/40 to-transparent" />
        </div>
        <p className="text-amber-200/40 text-[10px] uppercase tracking-[0.5em]">
          Made with gratitude · From a student
        </p>
      </div>
    </footer>
  )
}
