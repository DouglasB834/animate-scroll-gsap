"use client"

import React, { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Logo } from "./Logo"

gsap.registerPlugin(ScrollTrigger, useGSAP)

export const Navbar = () => {
  const navRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      // --- 1. Animação de Encolhimento (Shrink) ---
      // Esta timeline controla a transição da barra larga para a barra compacta (pill)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "body",
          start: "top -50", // Inicia após 50px de scroll
          end: "top -200", // Finaliza aos 200px
          scrub: 1, // Suaviza a animação com o scroll
        },
      })

      tl.to(navRef.current, {
        paddingTop: "0.6rem", // Reduz o respiro vertical
        paddingBottom: "0.6rem",
        backgroundColor: "rgba(26, 26, 26, 0.85)", // Tom escuro com transparência (blur)
        backdropFilter: "blur(12px)", // Efeito de vidro fosco
        boxShadow: "0 10px 30px -10px rgba(0,0,0,0.3)",
        borderRadius: "9999px", // Transforma em formato "pílula"
        marginTop: "1rem", // Afasta um pouco do topo
        width: "90%", // Fica um pouco menor que a largura total
        maxWidth: "600px", // Limita a expansão lateral no modo compacto
        color: "#FFFFFF", // Texto branco para contraste no fundo escuro
      })

      // Ajusta o tamanho da fonte dos links para ocupar menos espaço
      tl.to(".nav-link", {
        fontSize: "0.85rem",
        color: "#FFFFFF",
      }, "<")

      // Reduz o tamanho do logo
      tl.to(".logo-svg", {
        scale: 0.7,
      }, "<")

      // Ajusta a cor do texto do logo (se houver)
      tl.to(".logo-text-span", {
        color: "#FFFFFF",
      }, "<")

      // --- 2. Comportamento de Mostrar/Esconder no Scroll ---
      // Usamos o evento de atualização global para reagir instantaneamente à direção do scroll
      ScrollTrigger.create({
        onUpdate: (self) => {
          // Se estiver rolando muito perto do topo, sempre mostra a barra original
          if (self.scroll() < 100) {
             gsap.to(containerRef.current, { yPercent: 0, duration: 0.3, overwrite: true })
             return
          }

          if (self.direction === 1) {
            // Rolar para baixo (esconde rápido para limpar a visão)
            gsap.to(containerRef.current, { yPercent: -120, duration: 0.2, overwrite: true })
          } else if (self.direction === -1) {
            // Rolar para cima (mostra imediatamente para facilitar a navegação)
            gsap.to(containerRef.current, { yPercent: 0, duration: 0.2, overwrite: true })
          }
        }
      })
    },
    { scope: containerRef }
  )

  const navLinks = [
    { name: "Início", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Location", href: "#location" },
  ]

  // Função para scroll suave usando Lenis (instância global capturada no app/layout)
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target && (window as any).lenis) {
      (window as any).lenis.scrollTo(target, {
        offset: 0,
        duration: 2, // Duração fluida para o movimento não ser brusco
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Easing personalizado
      })
    }
  }

  return (
    // Container fixo no topo. yPercent é usado para esconder/mostrar via GSAP.
    <div ref={containerRef} className="fixed top-0 left-0 w-full z-[100] flex justify-center px-4 pointer-events-none">
      <nav
        ref={navRef}
        className="flex w-full items-center justify-between px-8 py-6 pointer-events-auto text-white"
        style={{ width: "100%", maxWidth: "1400px" }}
      >
        <div className="logo-container flex items-center">
          {/* Logo component customizado com classes para animação */}
          <Logo className="logo-svg origin-left" />
        </div>

        <div className="flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="nav-link text-lg font-medium tracking-tight text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              {link.name}
            </a>
          ))}

          <button className="hidden md:block bg-primary text-primary-foreground px-6 py-2 rounded-full font-medium hover:scale-105 transition-transform">
            Get Started
          </button>
        </div>
      </nav>
    </div>
  )
}
