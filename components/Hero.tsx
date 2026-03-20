"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CONTENT } from "@/constants/content";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoMainRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !videoMainRef.current || !contentRef.current || !cardsRef.current) return;

    const cards = Array.from(cardsRef.current.children);

    // Timeline para o efeito expansivo estilo Waabi
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      },
    });

    // 1. O vídeo principal começa com escala menor e bordas arredondadas (como uma janela)
    // No Waabi ele expande para preencher a tela.
    tl.fromTo(
      videoMainRef.current,
      {
        scale: 0.6,
        borderRadius: "40px",
        clipPath: "inset(0% 0% 0% 0% round 40px)",
      },
      {
        scale: 1,
        borderRadius: "0px",
        clipPath: "inset(0% 0% 0% 0% round 0px)",
        ease: "none",
      },
      0
    );

    // 2. Animar os cards flutuantes em parallax com rotação e profundidade
    cards.forEach((card, index) => {
      const directionX = index % 2 === 0 ? -1 : 1;
      const directionY = index < 2 ? -1 : 1;
      const speed = (index + 1) * 80;

      tl.fromTo(
        card,
        {
          y: speed * 2,
          x: directionX * speed * 0.5,
          rotation: directionX * 10,
          opacity: 0,
          scale: 0.5,
          filter: "blur(10px)",
        },
        {
          y: -speed * 3,
          x: directionX * speed * 2,
          rotation: directionX * -15,
          opacity: 1,
          scale: 1.2,
          filter: "blur(0px)",
          ease: "none",
        },
        0
      );
    });

    // 3. Fade out do texto central
    tl.to(
      contentRef.current,
      {
        opacity: 0,
        y: -100,
        scale: 0.9,
        filter: "blur(10px)",
        ease: "none",
      },
      0.1
    );

  }, []);

  const floatingVideos = [
    "https://assets.mixkit.co/videos/preview/mixkit-top-view-of-a-plate-of-pasta-on-a-table-41221-large.mp4",
    "https://assets.mixkit.co/videos/preview/mixkit-sushi-pieces-on-a-plate-with-chopsticks-41220-large.mp4",
    "https://assets.mixkit.co/videos/preview/mixkit-pouring-coffee-into-a-cup-41226-large.mp4",
    "https://assets.mixkit.co/videos/preview/mixkit-chocolate-cake-with-strawberries-on-a-plate-41228-large.mp4",
  ];

  return (
    <section
      ref={containerRef}
      className="relative h-[300vh] w-full bg-background"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Camada de Vídeo Principal */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-black">
          <video
            ref={videoMainRef}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
          >
            <source
              src="https://pixabay.com/videos/download/video-6409_medium.mp4"
              type="video/mp4"
            />
          </video>
          {/* Overlay escuro opcional para legibilidade inicial */}
          <div className="absolute inset-0 bg-black/30" />
        </div>

        {/* Camada de Cards Flutuantes (Visual similar ao Waabi) */}
        <div ref={cardsRef} className="pointer-events-none absolute inset-0 z-10">
          {floatingVideos.map((src, i) => (
            <div
              key={i}
              className={`absolute overflow-hidden rounded-2xl border-4 border-white/10 shadow-2xl ${i === 0 ? "top-[10%] left-[10%] w-64 h-80" :
                  i === 1 ? "top-[15%] right-[10%] w-72 h-48" :
                    i === 2 ? "bottom-[15%] left-[15%] w-80 h-56" :
                      "bottom-[10%] right-[15%] w-60 h-72"
                }`}
            >
              <video autoPlay muted loop playsInline className="h-full w-full object-cover">
                <source src={src} type="video/mp4" />
              </video>
            </div>
          ))}
        </div>

        {/* Conteúdo de Texto */}
        <div
          ref={contentRef}
          className="relative z-20 flex h-full flex-col items-center justify-center p-6 text-center"
        >
          <div className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-md">
            Riff Principal • Descoberta Criativa
          </div>
          <h1 className="max-w-4xl text-5xl font-bold tracking-tight leading-none text-white md:text-8xl">
            {CONTENT.hero.title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-white/90 md:text-2xl leading-relaxed">
            {CONTENT.hero.subtitle}
          </p>
          <div className="mt-12 flex flex-col sm:flex-row gap-6">
            <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 px-10 py-8 text-xl font-semibold shadow-[0_0_20px_rgba(255,107,0,0.4)]">
              {CONTENT.hero.cta}
            </Button>
            <Button size="lg" variant="outline" className="rounded-full border-2 border-white/20 bg-white/5 px-10 py-8 text-xl font-semibold text-white backdrop-blur-md hover:bg-white/10">
              Conhecer Lugares
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
