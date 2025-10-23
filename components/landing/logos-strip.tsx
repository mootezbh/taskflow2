"use client"

import Image from "next/image"

const logos = [
  { src: "/placeholder-logo.svg", alt: "Brand One" },
  { src: "/placeholder-logo.svg", alt: "Brand Two" },
  { src: "/placeholder-logo.svg", alt: "Brand Three" },
  { src: "/placeholder-logo.svg", alt: "Brand Four" },
  { src: "/placeholder-logo.svg", alt: "Brand Five" },
]

export function LogosStrip() {
  return (
    <section aria-label="Trusted by companies" className="py-10 px-4 border-t border-border/60 bg-background/50">
      <div className="max-w-6xl mx-auto">
        <p className="text-center text-sm text-muted-foreground mb-6">Trusted by teams worldwide</p>
        <div className="flex flex-wrap items-center justify-center gap-8 opacity-70">
          {logos.map((logo, i) => (
            <div key={i} className="h-6 w-28 relative">
              <Image src={logo.src} alt={logo.alt} fill className="object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
