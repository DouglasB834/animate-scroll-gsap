"use client"

import React, { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { Logo } from "./Logo"

export const Intro = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const leftDoorRef = useRef<HTMLDivElement>(null)
  const rightDoorRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      // Bloqueia o scroll do Lenis durante a introdução
      if ((window as any).lenis) {
        (window as any).lenis.stop()
      }

      const tl = gsap.timeline({
        onComplete: () => {
          // Libera o scroll do Lenis
          if ((window as any).lenis) {
            (window as any).lenis.start()
          }
          // Garante que o container suma e não bloqueie interações
          gsap.set(containerRef.current, { display: "none", autoAlpha: 0 })
        },
      })

      // 1. Aparece o Logo no centro
      tl.from(logoRef.current, {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: "power3.out",
      })

      // 2. Pequena pausa para o usuário ver a marca
      tl.to({}, { duration: 0.8 })

      // 3. A "Porta" se abre (cada lado para um canto) e o logo some
      tl.to(leftDoorRef.current, {
        xPercent: -100,
        duration: 1.5,
        ease: "power4.inOut",
      }, "open")

      tl.to(rightDoorRef.current, {
        xPercent: 100,
        duration: 1.5,
        ease: "power4.inOut",
      }, "open")

      tl.to(logoRef.current, {
        opacity: 0,
        scale: 1.2,
        duration: 0.8,
        ease: "power2.in",
      }, "open+=0.2")

      // 4. Efeito de fade out no container final para não haver corte seco
      tl.to(containerRef.current, {
        opacity: 0,
        duration: 0.5,
        pointerEvents: "none",
      }, "-=0.2")
    },
    { scope: containerRef }
  )

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-transparent"
    >
      {/* Lado Esquerdo da Porta */}
      <div
        ref={leftDoorRef}
        className="absolute left-0 h-full w-1/2 bg-[#1A1A1A] will-change-transform"
      />

      {/* Lado Direito da Porta */}
      <div
        ref={rightDoorRef}
        className="absolute right-0 h-full w-1/2 bg-[#1A1A1A] border-l border-white/5 will-change-transform"
      />

      {/* Logo Centralizado */}
      <div ref={logoRef} className="relative z-10 flex flex-col items-center">
        <Logo className="scale-[1.5] text-white" />
        <div className="mt-4 h-px w-24 bg-primary/50" />
        <p className="mt-4 text-xs tracking-[0.5em] text-white/40 uppercase">
          Estudo de Movimento
        </p>
      </div>
    </div>
  )
}
