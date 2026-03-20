/* eslint-disable @next/next/no-img-element */
"use client"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { useGSAP } from "@gsap/react"
import Lenis from "lenis"
import { useRef } from "react"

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
            yPercent: - heroHeaderProgress * 100,
          })

          // (1b) Opacidade separada: começa a sumir de 15% a 29% do scroll
          const fadeStart = 0.10  // quando começa a sumir
          const fadeEnd = 0.24    // quando some de vez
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
            Math.min((progress - 0.20) / 0.21, 1) // Janela de animação: de 20% a 41% do progresso total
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
            Math.min((progress - 0.51) / 0.40, 1) // Janela de animação: de 71% a 100%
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
    <div ref={containerRef}>
      <section className="hero relative w-full h-svh max-[1000px]:z-2">
        <div className="hero-img absolute top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2 overflow-hidden will-change-[transform,opacity,width,height]">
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
        <div className="hero-header text-white items-center absolute w-full h-full p-16 flex sm:items-end will-change-[transform,opacity,width,height]">
          <h1 className=" sm:w-[74%] sm:text-[5rem] font-normal tracking-[-0.3rem] leading-none max-[1000px]:w-full max-[1000px]:text-[2.4rem] max-[1000px]:p-8">
            A study of motion with gsap <br />
            Encontre seu Proximo Restaurante favorito
          </h1>
          <p></p>
        </div>
        <div className="hero-copy absolute w-full h-full p-16 flex items-end will-change-[transform,opacity,width,height]">
          <h3 className="w-[50%] text-[3rem] font-normal tracking-[-0.3rem] leading-none max-[1000px]:w-full max-[1000px]:text-[2rem] max-[1000px]:p-8">
            the moment here stillness tranck Lorem ipsum dolor sit amet consectetur adipisicing elit. Modi tenetur fugiat vel!
          </h3>
        </div>
      </section>

      <section className="about relative w-full h-svh mt-[140svh] overflow-hidden flex items-center justify-center text-center">
        <div className="about-images p-16 w-full h-full flex justify-between items-center will-change-transform">
          {[
            [
              { type: "image", src: "/pexels-1.jpg" },
              // { type: "video", src: "/video1.mp4" },
              { type: "image", src: "/pexels-2.jpg" },
              { type: "image", src: "/pexels-3.jpg" },
              { type: "image", src: "/pexels-4.jpg" },
              { type: "image", src: "/pexels-5.jpg" },
            ],
            [
              { type: "image", src: "/pexels-6.jpg" },
              { type: "video", src: "/video-2.mp4" },
              { type: "image", src: "/pexels-7.jpg" },
              { type: "image", src: "/pexels-8.jpg" },
              // { type: "image", src: "/pexels-9.jpg" },
              { type: "image", src: "/pexels-10.jpg" },
              { type: "video", src: "https://www.pexels.com/pt-br/download/video/7048836/" },
            ],
            [
              { type: "image", src: "/pexels-11.jpg" },
              { type: "image", src: "/pexels-12.jpg" },
              { type: "video", src: "/video-3.mp4" },
              // { type: "image", src: "/pexels-13.jpg" },
              { type: "image", src: "/pexels-14.jpg" },
              { type: "video", src: "https://www.pexels.com/pt-br/download/video/5223106/" },
            ],
            [
              { type: "image", src: "/pexels-16.jpg" },
              { type: "video", src: "/video-4.mp4" },
              // { type: "image", src: "/pexels-17.jpg" },
              { type: "image", src: "/pexels-18.jpg" },
              { type: "video", src: "/video-5.mp4" },
              { type: "image", src: "/pexels-19.jpg" },
            ],
          ].map((col, colIndex) => (
            <div
              className="about-imgs-col relative h-[125%] flex flex-col justify-around will-change-transform"
              id={`about-imgs-col-${colIndex + 1}`}
              key={colIndex}
            >
              {col.map((resource, i) => (
                <div
                  className="img w-[125px] rounded-[10px] overflow-hidden max-[1000px]:w-[75px] max-[1000px]:h-[75px] max-[1000px]:opacity-25 max-[1000px]:filter max-[1000px]:saturate-0"
                  key={i}
                >
                  {resource.type === "image" ? (
                    <img src={resource.src} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <video
                      src={resource.src}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="none"
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="about-header  absolute top-[55%] xl:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  w-11/12 xl:w-[50%] flex justify-center items-center">
          <h2 className=" text-2xl md:text-4xl md:w-1/2 text-center">
            fragments of motion and atmosphere gathered into a drifting
            collection{" "}
          </h2>
        </div>
      </section>



      <section className="outro relative w-full h-svh flex items-center justify-center text-center bg-[#cecec61b]">
        <h2>toma no cu the frame settles back into a quiet</h2>
      </section>
    </div>
  )
}
