# GSAP + Next.js — Implementação e manutenção

Este documento descreve passo a passo como o GSAP (ScrollTrigger, SplitText) e o Lenis foram integrados no Next.js neste projeto. Use-o para **replicar** a implementação noutro componente ou projeto, ou para **manutenção** (alterar timings, adicionar animações, corrigir bugs).

**Componente de referência:** `components/testescroll.tsx`

---

## 1. Dependências e instalação

Pacotes usados (conforme `package.json`):

- `gsap` — motor de animações
- `@gsap/react` — hook `useGSAP()` e cleanup com React
- `lenis` — smooth scroll (drive manual via `gsap.ticker`)

Instalação:

```bash
npm install gsap @gsap/react lenis
```

---

## 2. Requisitos Next.js / App Router

- O componente que usa GSAP deve ser **Client Component**: coloque **`"use client"`** no topo do ficheiro.
- O componente é importado numa page ou layout normalmente (ex.: `app/page.tsx`). Não é necessária configuração extra no Next para o GSAP.

---

## 3. Registro de plugins e useGSAP

**Uma vez no módulo** (fora do componente):

```js
gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)
```

**Dentro do componente:**

- Crie uma ref para o container: `const containerRef = useRef<HTMLDivElement>(null)`.
- Use o hook com **scope**: `useGSAP(() => { ... }, { scope: containerRef })`.

O **scope** faz com que todos os seletores de texto (ex.: `.hero`, `.hero-img`) sejam resolvidos apenas dentro do nó referenciado por `containerRef`. Isso evita conflitos entre páginas/componentes e garante que o cleanup do `gsap.context()` reverta apenas o que pertence a este componente.

O **return** do callback do `useGSAP()` pode ser uma função de cleanup (para Lenis e ticker). ScrollTriggers e SplitText criados dentro do callback são revertidos automaticamente pelo hook ao desmontar.

---

## 4. Integração Lenis + GSAP

Tudo isto fica **dentro** do callback do `useGSAP()`.

**Criação do Lenis:**

```js
const lenis = new Lenis()
```

**Ligar scroll ao ScrollTrigger (obrigatório):**

```js
lenis.on("scroll", () => ScrollTrigger.update())
```

Sem isto, o ScrollTrigger usa o scroll nativo; com Lenis a conduzir o scroll, é preciso chamar `ScrollTrigger.update()` em cada frame de scroll para as animações acompanharem.

**Drive do Lenis pelo ticker do GSAP:**

```js
const tickerCallback = (time: number) => lenis.raf(time * 1000)
gsap.ticker.add(tickerCallback)
gsap.ticker.lagSmoothing(0)
```

O Lenis espera tempo em milissegundos; o ticker do GSAP passa tempo em segundos, daí `time * 1000`.

**Cleanup manual (no return do callback do useGSAP):**

Lenis e o ticker **não** são revertidos pelo `gsap.context()`. É preciso:

```js
return () => {
  lenis.destroy()
  gsap.ticker.remove(tickerCallback)
}
```

---

## 5. Hero: ScrollTrigger pinado e onUpdate

O hero usa um único `ScrollTrigger.create` com a secção pinada e um `onUpdate` que, em função de `self.progress` (0 a 1), controla três fases.

**Configuração do ScrollTrigger (linhas ~30–37 em testescroll.tsx):**

- `trigger: ".hero"`
- `start: "top top"`
- `end: "+${window.innerHeight * 3.5}px"` — comprimento do scroll da secção pinada (3.5× altura da viewport)
- `pin: true`, `pinSpacing: false`, `scrub: 1`

**Fases no onUpdate:**

| Progress (aprox.) | O que controla |
|-------------------|-----------------|
| 0 → 0.29 | **Fase 1 — hero-header:** `heroHeaderProgress = progress / 0.29`; `gsap.set(".hero-header", { yPercent: -heroHeaderProgress * 100 })` (título sobe). |
| 0.20 → 0.41 | **Fase 2 — hero-copy (palavras):** `heroWordsProgress = (progress - 0.20) / 0.21`; opacidade de cada palavra do SplitText em função de `heroWordsProgress`. |
| > 0.64 | **Esconder copy:** `gsap.to(".hero-copy h3", { opacity: 0 })`; ao rolar para cima (`progress <= 0.64`) volta a `opacity: 1`. |
| 0.71 → 1 | **Fase 3 — hero-img:** `heroImgProgress = (progress - 0.71) / 0.29`; `gsap.set(".hero-img", { width, height, borderRadius })` interpolados com `gsap.utils.interpolate` (imagem reduz até 150×150 e border-radius 10). |

**Valores de progress para manutenção:**

| Valor | Significado |
|-------|-------------|
| 0.20 | Início da revelação das palavras do hero-copy (quanto menor, mais cedo o texto aparece). |
| 0.29 | Fim da subida do hero-header; tamanho da janela da fase 1. |
| 0.21 | Janela de progress em que as palavras aparecem (0.20 + 0.21 = 0.41). |
| 0.64 | A partir daqui o bloco hero-copy h3 fica com opacity 0. |
| 0.71 | Início da redução da hero-img. |
| 0.29 | Janela da fase 3 (0.71 a 1). |

Para o **texto do hero-copy aparecer mais cedo**, reduza o **0.20** na expressão `(progress - 0.20) / 0.21` (linhas ~43–45 em testescroll.tsx).

---

## 6. SplitText no hero

Dentro do callback do useGSAP:

```js
const heroCopySplit = SplitText.create(".hero-copy h3", {
  type: "words",
  wordsClass: "word",
})
```

- `type: "words"` — quebra por palavras para animar opacidade por palavra.
- Não é necessário chamar `.revert()` manualmente; ao desmontar, o `gsap.context()` do useGSAP reverte a instância SplitText.

---

## 7. Secção About: parallax das colunas

Configuração por coluna (array de objetos com `id` e `y`):

```js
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
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  })
})
```

Os `id` devem corresponder aos atributos `id` dos elementos no JSX (ex.: `id="about-imgs-col-1"`). O seletor deve usar `#` (ex.: `#${id}`).

---

## 8. Manutenção e troubleshooting

- **Texto hero-copy a aparecer mais cedo:** Reduza o valor de início de `heroWordsProgress` em `components/testescroll.tsx` (linhas ~43–45). Actualmente `(progress - 0.20) / 0.21`; por exemplo `(progress - 0.12) / 0.25` faz o texto começar mais cedo.

- **Seletores:** Use sempre classe ou ID correctos (ex.: `.hero-img` e não `hero-img`). Com scope, os seletores são resolvidos dentro do `containerRef`.

- **Lenis não actualiza ScrollTrigger:** Confirme que existe `lenis.on("scroll", () => ScrollTrigger.update())` e que o ticker está a chamar `lenis.raf` (ex.: `gsap.ticker.add(tickerCallback)`).

- **Animações ou scroll “fantasma” ao sair da página:** Verifique se o cleanup do useGSAP inclui `lenis.destroy()` e `gsap.ticker.remove(tickerCallback)`.

- **Referência de classes/IDs:** Ver `AGENTS.md` para o mapa de classes CSS e alvos de animação.

---

## 9. Checklist para replicar noutro componente/projeto

1. Instalar: `npm install gsap @gsap/react lenis`.
2. No ficheiro do componente: `"use client"` no topo; imports de `gsap`, `ScrollTrigger`, `SplitText`, `useGSAP` (de `@gsap/react`), `Lenis`, `useRef`.
3. Fora do componente: `gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)`.
4. Dentro do componente: `const containerRef = useRef<HTMLDivElement>(null)` e `useGSAP(() => { ... }, { scope: containerRef })`.
5. Dentro do callback: criar Lenis; `lenis.on("scroll", () => ScrollTrigger.update())`; definir `tickerCallback` e `gsap.ticker.add(tickerCallback)`; `gsap.ticker.lagSmoothing(0)`; criar ScrollTriggers/SplitText/tweens; no `return` do callback, `lenis.destroy()` e `gsap.ticker.remove(tickerCallback)`.
6. No JSX: envolver o conteúdo num `<div ref={containerRef}>` para o scope funcionar.
