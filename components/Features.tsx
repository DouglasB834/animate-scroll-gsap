"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CONTENT } from "@/constants/content";

gsap.registerPlugin(ScrollTrigger);

export const Features = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !cardsRef.current) return;

    const cards = cardsRef.current.children;

    gsap.fromTo(
      cards,
      {
        y: 100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="bg-background py-24 md:py-32 relative w-full h-svh outro flex items-center justify-center text-center ">
      <div className="container mx-auto px-6">
        <div className="mb-20 max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            {CONTENT.sections.discovery.title}
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            {CONTENT.sections.discovery.description}
          </p>
        </div>

        <div
          ref={cardsRef}
          className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          {/* Feature Cards representativos de tipos de restaurante/descoberta */}
          <div className="group rounded-3xl bg-secondary p-8 transition-all hover:bg-primary hover:text-white">
            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white group-hover:bg-white group-hover:text-primary">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
              </svg>
            </div>
            <h3 className="mb-4 text-xl font-bold tracking-[-0.3rem] leading-none">Curadoria Inteligente</h3>
            <p className="text-muted-foreground group-hover:text-white/80">
              Lugares selecionados que combinam com o perfil do casal.
            </p>
          </div>

          <div className="group rounded-3xl bg-secondary p-8 transition-all hover:bg-primary hover:text-white">
            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white group-hover:bg-white group-hover:text-primary">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
              </svg>
            </div>
            <h3 className="mb-4 text-xl font-bold tracking-[-0.3rem] leading-none">Segurança e Conforto</h3>
            <p className="text-muted-foreground group-hover:text-white/80">
              Ambientes verificados para garantir a melhor experiência.
            </p>
          </div>

          <div className="group rounded-3xl bg-secondary p-8 transition-all hover:bg-primary hover:text-white">
            <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white group-hover:bg-white group-hover:text-primary">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4l3 3" />
              </svg>
            </div>
            <h3 className="mb-4 text-xl font-bold tracking-[-0.3rem] leading-none">Reserva em Segundos</h3>
            <p className="text-muted-foreground group-hover:text-white/80">
              Rapidez e praticidade para você focar no que importa.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
