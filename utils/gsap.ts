import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Utilitário para criar animações de entrada (fade-in) baseadas em scroll.
 */
export const createFadeIn = (
  targets: gsap.TweenTarget,
  vars: gsap.TweenVars = {},
  triggerVars: ScrollTrigger.StaticVars = {}
) => {
  return gsap.from(targets, {
    opacity: 0,
    y: 30,
    duration: 1,
    ease: "power3.out",
    ...vars,
    scrollTrigger: {
      trigger: typeof targets === "string" ? targets : undefined,
      start: "top 85%",
      toggleActions: "play none none reverse",
      ...triggerVars,
    },
  });
};
