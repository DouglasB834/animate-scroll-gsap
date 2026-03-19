"use client";

import { ReactNode, useEffect } from "react";
import Lenis from "lenis";

/**
 * Componente que envolve a aplicação para fornecer um scroll suave (Smooth Scroll)
 * utilizando a biblioteca Lenis.
 */
export const SmoothScroll = ({ children }: { children: ReactNode }) => {
  useEffect(() => {
    // Inicialização do Lenis com configurações de suavidade e comportamento
    const lenis = new Lenis({
      duration: 1.2, // Duração do efeito de scroll
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Função de easing para suavizar o movimento
      orientation: "vertical", // Orientação do scroll
      gestureOrientation: "vertical", // Orientação do gesto (touch/trackpad)
      smoothWheel: true, // Habilita scroll suave para a roda do mouse
    });

    // Função de animação que atualiza o Lenis em cada frame
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    // Inicia o loop de animação
    requestAnimationFrame(raf);

    // Cleanup: Destrói a instância do Lenis quando o componente é desmontado
    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
};

