"use client"

import { useEffect } from "react"
import Lenis from "lenis"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

export const SmoothScroll = ({ children }: { children: React.ReactNode }) => {
  useEffect(() => {
    const lenis = new Lenis()

    // Sincroniza o ScrollTrigger do GSAP com o scroll do Lenis
    lenis.on("scroll", ScrollTrigger.update)

    // Conecta o GSAP Ticker ao Lenis para que ambos operem no mesmo timing
    const tickerCallback = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tickerCallback)
    gsap.ticker.lagSmoothing(0)

    // Expondo lenis globalmente para uso em componentes como a Navbar
    if (typeof window !== "undefined") {
      (window as any).lenis = lenis
    }

    return () => {
      lenis.destroy()
      gsap.ticker.remove(tickerCallback)
    }
  }, [])

  return <>{children}</>
}
