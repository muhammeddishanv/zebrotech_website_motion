"use client"

import { useEffect, ReactNode } from "react"
import Lenis from "lenis"
import "lenis/dist/lenis.css"

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Respect users who prefer reduced motion: keep native scrolling
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const lenis = new Lenis({
      lerp: 0.1,
      duration: 1,
      smoothWheel: true,
      wheelMultiplier: 1,
      anchors: { offset: -76 },
    })

    let frame = 0
    function raf(time: number) {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
