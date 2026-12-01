"use client"

import { useWaitlist } from "@/components/waitlist-context"

export function BeforeAfterVideo() {
  const { openWaitlist } = useWaitlist()

  return (
    <section id="before-after" className="py-20 border-t border-border" style={{ backgroundColor: "#0D0900" }}>
      <div className="mx-auto max-w-4xl px-6">
        <p className="text-center text-xs font-bold uppercase tracking-widest mb-4" style={{ color: "var(--amber)" }}>
          Listen for yourself
        </p>
        <h2 className="text-center text-3xl font-bold text-foreground sm:text-4xl text-balance">
          Same signal. Before and after.
        </h2>
        <p className="mt-4 text-center text-sm text-muted-foreground max-w-xl mx-auto">
          A real 40 m SSB signal, buried in band noise. A few seconds without processing, then the same
          seconds through RX. Use headphones.
        </p>

        <div className="mt-10 overflow-hidden rounded-xl border" style={{ borderColor: "var(--border)" }}>
          <video
            className="block w-full aspect-video bg-black"
            controls
            playsInline
            preload="metadata"
            poster="/images/rx-websdr-before-after-poster.webp"
          >
            <source src="/videos/rx-websdr-before-after.mp4" type="video/mp4" />
            <img
              src="/images/rx-websdr-before-after-poster.jpg"
              alt="Spectrogram of a 40 m SSB signal: noisy without processing, clean after RX"
              className="w-full block"
            />
          </video>
        </div>

        <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground max-w-2xl mx-auto">
          Real off-air signal, 7.174 MHz LSB, received on the University of Twente WebSDR (PI4THT). Processed
          with the RX engine in MAX mode; speech level matched in both halves. Results vary with signal strength.
        </p>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={openWaitlist}
            className="rounded px-8 py-3 text-sm font-bold uppercase tracking-widest transition-opacity hover:opacity-90"
            style={{ backgroundColor: "var(--amber)", color: "#0D0900" }}
          >
            Join the waitlist · $29 founding price
          </button>
        </div>
      </div>
    </section>
  )
}
