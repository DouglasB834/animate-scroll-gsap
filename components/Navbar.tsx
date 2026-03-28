"use client"

import React, { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Logo } from "./Logo"
import Link from "next/link"

gsap.registerPlugin(ScrollTrigger, useGSAP)

export const Navbar = () => {
  const navRef = useRef<HTMLElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      // Timeline for the shrink animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "body",
          start: "top -50", // Starts after 50px of scroll
          end: "top -200", // Completes at 200px
          scrub: 1,
        },
      })

      tl.to(navRef.current, {
        paddingTop: "0.75rem",
        paddingBottom: "0.75rem",
        backgroundColor: "rgba(253, 248, 243, 0.9)", // Brand Cream
        backdropFilter: "blur(12px)",
        boxShadow: "0 10px 30px -10px rgba(0,0,0,0.1)",
        borderRadius: "9999px",
        marginTop: "1rem",
        width: "auto",
        minWidth: "500px",
        left: "50%",
        xPercent: -50,
        height: "auto",
        color: "#1A1A1A",
      })

      tl.to(".nav-link", {
        fontSize: "0.875rem",
        color: "#1A1A1A",
      }, "<")

      tl.to(".logo-text", {
        color: "#1A1A1A",
      }, "<")

      tl.to(".logo-container", {
        scale: 0.8,
      }, "<")
    },
    { scope: containerRef }
  )

  const navLinks = [
    { name: "Início", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Location", href: "#location" },
  ]

  return (
    <div ref={containerRef} className="fixed top-0 left-0 w-full z-[100] flex justify-center px-4 pointer-events-none">
      <nav
        ref={navRef}
        className="flex w-full items-center justify-between px-8 py-6 transition-all duration-300 pointer-events-auto text-white"
        style={{ width: "100%", maxWidth: "1400px" }}
      >
        <div className="logo-container flex items-center">
          <Logo className="scale-90 origin-left logo-text" />
        </div>

        <div className="flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="nav-link text-lg font-medium tracking-tight text-foreground/80 hover:text-foreground transition-colors"
            >
              {link.name}
            </Link>
          ))}
          
          <button className="hidden md:block bg-primary text-primary-foreground px-6 py-2 rounded-full font-medium hover:opacity-90 transition-opacity">
            Começar
          </button>
        </div>
      </nav>
    </div>
  )
}
