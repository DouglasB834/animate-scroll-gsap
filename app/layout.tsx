import type { Metadata } from "next"
import { Geist_Mono, Nunito_Sans } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Animate Scroll GSAP | Estudo de Movimento",
  description: "Um estudo de animações fluidas e performance usando GSAP, ScrollTrigger e Lenis em Next.js.",
}

const nunitoSans = Nunito_Sans({ variable: '--font-sans' })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

import { Navbar } from "@/components/Navbar"
import { SmoothScroll } from "@/components/SmoothScroll"

import { Intro } from "@/components/Intro"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", nunitoSans.variable)}
    >
      <body>
        <ThemeProvider>
          <SmoothScroll>
            <Intro />
            <Navbar />
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  )
}
