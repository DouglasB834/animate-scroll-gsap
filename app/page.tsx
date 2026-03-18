import { Hero } from "@/components/Hero"
import { Logo } from "@/components/Logo"
import { Features } from "@/components/Features"
import { SmoothScroll } from "@/components/SmoothScroll"
import { Footer } from "@/components/Footer"
import { Testescroll } from "@/components/testescroll"

export default function Page() {
  return (
    <SmoothScroll>
      {/* <main className="flex min-h-screen flex-col">
        <nav className="fixed top-8 left-1/2 z-50 flex w-[90%] max-w-2xl -translate-x-1/2 items-center justify-between rounded-2xl border border-white/20 bg-white/80 p-4 shadow-2xl backdrop-blur-xl md:w-full">
          <Logo />
          <div className="hidden items-center gap-8 md:flex">
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Home</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Lugares</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Sobre</a>
          </div>
          <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-black text-white hover:bg-black/80 transition-all">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </nav>
        <Hero />
        <Features />
        <Footer />
      </main>  */}
      <Testescroll />
    </SmoothScroll>
  )
}
