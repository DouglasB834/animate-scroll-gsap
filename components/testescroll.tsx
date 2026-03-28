/* eslint-disable @next/next/no-img-element */
"use client"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { useGSAP } from "@gsap/react"
import Lenis from "lenis"
import { useRef } from "react"
import { About } from "./About"
import { Location } from "./Location"

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

export const Testescroll = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      // --- Configuração do Lenis (Smooth Scroll) ---
      const lenis = new Lenis()
      // Sincroniza o ScrollTrigger do GSAP com o scroll do Lenis
      lenis.on("scroll", () => ScrollTrigger.update())

      // Conecta o GSAP Ticker ao Lenis para que ambos operem no mesmo timing
      const tickerCallback = (time: number) => lenis.raf(time * 1000)
      gsap.ticker.add(tickerCallback)
      gsap.ticker.lagSmoothing(0) // Garante que não haja saltos bruscos se o frame dropar

      // --- Efeito de Texto (SplitText) ---
      // Divide o h3 da hero em palavras individuais para animá-las separadamente
      const heroCopySplit = SplitText.create(".hero-copy h3", {
        type: "words",
        wordsClass: "word",
      })

      let isHeroCopyHidden = false

      // --- ScrollTrigger Principal (Seção Hero) ---
      ScrollTrigger.create({
        trigger: ".hero",
        start: "top, top", // Inicia quando o topo da hero encosta no topo da tela
        end: `+${window.innerHeight * 2.2}px`, // Estende o scroll da hero por 3.5 viewports == onde vai parar final
        pin: true, // "Fixa" a seção no lugar enquanto o scroll acontece
        pinSpacing: false, // Permite que a seção seguinte suba "por baixo" ou acompanhe sem espaços
        scrub: 1, // Suaviza a animação com base no movimento do scroll
        onUpdate: (self) => {
          const progress = self.progress // Valor de 0 a 1 representando o progresso do scroll no trigger

          // (1) Animação do Header (Título H1): sobe conforme o scroll
          const heroHeaderProgress = Math.min(progress / 0.29, 1) // Completa aos 29% do scroll
          gsap.set(".hero-header", {
            yPercent: -heroHeaderProgress * 100,
          })

          // (1b) Opacidade separada: começa a sumir de 15% a 29% do scroll
          const fadeStart = 0.1 // quando começa a sumir
          const fadeEnd = 0.24 // quando some de vez
          const headerOpacityProgress = Math.max(
            0,
            Math.min((progress - fadeStart) / (fadeEnd - fadeStart), 1)
          )
          const headerOpacity = 1 - headerOpacityProgress
          gsap.set(".hero-header", {
            yPercent: -heroHeaderProgress * 100,
            opacity: headerOpacity,
          })

          // (2) Animação das Palavras (Subtitle): aparecem gradualmente
          const heroWordsProgress = Math.max(
            0,
            Math.min((progress - 0.2) / 0.21, 1) // Janela de animação: de 20% a 41% do progresso total
          )
          const totalWord = heroCopySplit.words.length
          //fn para opaciade
          heroCopySplit.words.forEach((word, i) => {
            const wordStart = i / totalWord
            const wordEnd = (i + 1) / totalWord
            // Calcula a opacidade individual de cada palavra baseada no progresso atual
            const wordOpacity = Math.max(
              0,
              Math.min(
                (heroWordsProgress - wordStart) / (wordEnd - wordStart),
                1
              )
            )
            gsap.set(word, { opacity: wordOpacity })
          })

          // (3) Visibilidade do Copy: oculta o texto após certo ponto do scroll
          if (progress > 0.47 && !isHeroCopyHidden) {
            isHeroCopyHidden = true
            gsap.to(".hero-copy h3", { opacity: 0, duration: 0.2 })
          } else if (progress <= 0.47 && isHeroCopyHidden) {
            isHeroCopyHidden = false
            gsap.to(".hero-copy h3", { opacity: 1, duration: 0.2 })
          }

          // (4) Animação da Imagem Central: diminui e ganha borda arredondada
          const heroImgProgress = Math.max(
            0,
            Math.min((progress - 0.51) / 0.4, 1) // Janela de animação: de 71% a 100%
          )
          // Interpola o tamanho da imagem da viewport inteira para 150px
          const heroImageWidth = gsap.utils.interpolate(
            window.innerWidth,
            250,
            heroImgProgress
          )
          const heroImageHeight = gsap.utils.interpolate(
            window.innerHeight,
            250,
            heroImgProgress
          )
          const heroImgBorderRadius = gsap.utils.interpolate(
            0, // Quadrado
            10, // Arredondado
            heroImgProgress
          )
          gsap.set(".hero-img", {
            width: heroImageWidth,
            height: heroImageHeight,
            borderRadius: heroImgBorderRadius,
          })
        },
      })

      // --- Animação da Seção About (Colunas) ---
      // Define o deslocamento Y para cada coluna de imagens criar efeito de movimento desalinhado (parallax)
      const aboutImagCols = [
        { id: "about-imgs-col-1", y: -500 },
        { id: "about-imgs-col-2", y: -250 },
        { id: "about-imgs-col-3", y: -250 },
        { id: "about-imgs-col-4", y: -500 },
      ]
      aboutImagCols.forEach(({ id, y }) => {
        gsap.to(`#${id}`, {
          y,
          scrollTrigger: {
            trigger: ".about",
            start: "top bottom", // Começa quando a seção about aparece no fundo
            end: "bottom top", // Termina quando ela sai pelo topo
            scrub: true, // Sincroniza movimento com o scroll
          },
        })
      })

      // Cleanup: Remove callbacks e instâncias ao desmontar o componente
      return () => {
        lenis.destroy()
        gsap.ticker.remove(tickerCallback)
      }
    },
    { scope: containerRef }
  )

  return (
    <div ref={containerRef} className="">
      <section id="hero" className="hero relative h-svh w-full max-[1000px]:z-2">
        <div className="hero-img absolute top-1/2 left-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 overflow-hidden will-change-[transform,opacity,width,height]">
          <video
            src="https://www.pexels.com/pt-br/download/video/4253350/"
            // poster="/hero-poster.png"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="hero-header absolute flex h-full w-full items-center p-16 text-white will-change-[transform,opacity,width,height] sm:items-end">
          <h1 className="leading-none font-normal tracking-[-0.3rem] max-[1000px]:w-full max-[1000px]:p-8 max-[1000px]:text-[2.4rem] sm:w-[74%] sm:text-[5rem]">
            A study of motion with gsap <br />
            Encontre seu Proximo Restaurante favorito
          </h1>
          <p></p>
        </div>
        <div className="hero-copy absolute flex h-full w-full items-end p-16 will-change-[transform,opacity,width,height]">
          <h3 className="w-[50%] text-[3rem] leading-none font-normal tracking-[-0.3rem] max-[1000px]:w-full max-[1000px]:p-8 max-[1000px]:text-[2rem] text-white">
            the moment here stillness tranck Lorem ipsum dolor sit amet
            consectetur adipisicing elit. Modi tenetur fugiat vel!
          </h3>
        </div>
      </section>

      <About />
      <Location />
    </div>
  )
}
