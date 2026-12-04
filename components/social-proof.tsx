"use client"

import { DOWNLOAD_URL } from "@/lib/links"

export function SocialProof() {
  return (
    <section
      className="py-24 border-t border-border relative overflow-hidden"
      style={{ backgroundColor: "var(--surface-2)" }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/professional-amateur-radio-shack-multiple-monitors.jpg"
          alt=""
          className="h-full w-full object-cover"
          style={{ opacity: 0.04 }}
        />
      </div>

      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <p
          className="text-xs font-bold uppercase tracking-widest mb-4"
          style={{ color: "var(--amber)" }}
        >
          From the shack
        </p>
        <h2 className="text-3xl font-bold text-foreground sm:text-4xl text-balance">
          Out now as TangoXray RX
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          ClearBand shipped under its new name, TangoXray RX. Core is free. Pro runs for 15 days in
          the app with no key and no card, then it is a one-time $49.
        </p>
        <a
          href={DOWNLOAD_URL}
          className="mt-8 rounded px-8 py-3 text-sm font-bold uppercase tracking-widest transition-opacity hover:opacity-90"
          style={{ backgroundColor: "var(--amber)", color: "#0D0900" }}
        >
          Download Free
        </a>
      </div>
    </section>
  )
}
