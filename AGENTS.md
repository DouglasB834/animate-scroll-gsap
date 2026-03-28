# AGENTS.md — Classes CSS e stack de animação (Testescroll)

Este documento organiza as classes e IDs de CSS global usadas pelo componente **Testescroll** e descreve a stack de animação planejada (GSAP, ScrollTrigger, SplitText, ReactLenis) para referência futura. Use-o para saber qual classe existe, por que foi usada e como se relaciona com as animações.

**Arquivos de referência:**
- `app/globals.css` — estilos globais das seções e componentes
- `components/testescroll.tsx` — estrutura do hero, about e outro

### Descrição da empresa

Somos uma empresa que pesquisa novas maneiras de descobrir lugares para comer, combinando grandes ideias com design atraente. Nosso principal produto é um aplicativo que você pode usar em qualquer lugar e que implementa novas técnicas criativas. Nosso público-alvo são casais. Queremos transmitir uma sensação de inocência, sem deixar de ser profissionais.

---

## Stack de animação (planejada)

As animações do projeto serão feitas com:

| Ferramenta | Papel |
|------------|--------|
| **GSAP** | Motor de animações: tweens, timelines, controle de propriedades (transform, opacity, etc.). |
| **ScrollTrigger** | Plugin GSAP: dispara animações com base no scroll (triggers, scrub, pin). Integra com o scroll para progresso e valores corretos. |
| **SplitText** | Plugin GSAP: quebra texto em chars/words/lines para animar entrada e saída de títulos e copy. |
| **ReactLenis** | Smooth scroll em React; integração com GSAP/ScrollTrigger para scroll suave e valores de progresso corretos. |

Implementação detalhada no Next.js (setup, Lenis, ScrollTrigger, SplitText, timings da hero, about, troubleshooting): ver [docs/GSAP-NEXT.md](docs/GSAP-NEXT.md).

O CSS em `globals.css` está preparado com seletores e propriedades (ex.: `will-change`, `transform`) pensados para serem animados por essa stack.

---

## GSAP em React / Next.js — pontos importantes (uso futuro)

Referência: [GSAP – React](https://gsap.com/resources/React/). Resumo para implementar GSAP com React/Next sem conflitos e com cleanup correto.

### useGSAP() em vez de useEffect/useLayoutEffect

- Use o hook **`useGSAP()`** do pacote **`@gsap/react`** em vez de `useEffect`/`useLayoutEffect` para animações.
- Ele faz **cleanup automático** via `gsap.context()`: animações, ScrollTriggers, Draggables e SplitText criados dentro do hook são **revertidos** quando o componente desmonta.
- Instalação: `npm install gsap @gsap/react`.
- Sempre registrar o hook: `gsap.registerPlugin(useGSAP);` (evita divergências entre versões do React).

### Next.js / App Router / SSR

- O hook é seguro em **Next** e outros ambientes com SSR, desde que seja usado em **componentes de cliente**.
- Com **App Router** e React Server Components, coloque **`"use client"`** no topo do ficheiro onde usar `useGSAP()`.

### Cleanup e React 18 Strict Mode

- O **cleanup** é essencial: no React 18 o Strict Mode chama os effects **duas vezes**, o que pode gerar animações duplicadas ou problemas com tweens `from()` se não houver revert.
- Tudo o que for criado **durante a execução** do `useGSAP()` entra no context e é revertido no unmount. Animações criadas **depois** (clicks, `setTimeout`, etc.) **não** entram no context e **não** são limpas automaticamente.

### Animações em event handlers (context-safe)

- Animações disparadas em **cliques** ou outros eventos (depois do hook executar) **não** são context-safe por defeito.
- Use **`contextSafe()`** (exposto pelo retorno do `useGSAP()` ou como 2º argumento do callback) para envolver a função do handler: assim os objetos GSAP criados nessa função passam a ser revertidos no cleanup e os seletores respeitam o **scope**.
- Exemplo: `const onClickGood = contextSafe(() => { gsap.to('.good', { rotation: 180 }); });` e usar `onClickGood` no `onClick`.

**Exemplo: seguro vs inseguro (scope + cleanup)**

```jsx
const container = useRef();

useGSAP(() => {
	// ✅ safe, created during execution, selector text scoped
	gsap.to('.good', { x: 100 });
}, { scope: container });

// ❌ Unsafe! Created on interaction and not wrapped in contextSafe()
// animation will not be cleaned up
// Selector text also isn't scoped to the container.
const onClickBad = () => {
	gsap.to('.bad', { y: 100 });
};

return (
	<div ref={container}>
		<div className="good"></div>
		<button onClick={onClickBad} className="bad"></button>
	</div>
);
```

### Config do useGSAP()

- Segundo argumento pode ser **array de dependências** (como no `useEffect`) ou um **objeto de config**:
  - **`dependencies`**: array (default `[]`) — quando re-executar o effect.
  - **`scope`**: ref do React — limita os seletores de texto (ex.: `.box`) aos descendentes desse container; muito útil para evitar conflitos entre páginas/componentes.
  - **`revertOnUpdate`**: boolean (default `false`) — se `true`, ao mudar uma dependência o context é revertido e a cleanup é executada; útil quando se quer recriar animações quando o estado muda.

### Resumo prático

1. Instalar `gsap` e `@gsap/react`; importar `useGSAP` e fazer `gsap.registerPlugin(useGSAP)`.
2. Em Next/App Router: `"use client"` no ficheiro.
3. Preferir `useGSAP(() => { ... }, { scope: containerRef })` para scoping e cleanup automático.
4. Animações em handlers (click, etc.): envolver em `contextSafe()`.
5. Plugins (ScrollTrigger, SplitText): registar com `gsap.registerPlugin(...)` e usá-los dentro do callback do `useGSAP()` para ficarem incluídos no cleanup.

---

## Seletores globais

Aplicam a todas as sections e tipografia usada no Testescroll.

| Seletor | Onde está no TSX | Propósito |
|--------|-------------------|-----------|
| `section` | Todas as `<section>` (hero, about, outro) | `position: relative`, `width: 100%`, `height: 100svh` — uma viewport cheia por seção; referência para posicionamento e ScrollTrigger. |
| `h1` | Dentro de `.hero-header` | `font-size: 5rem` (3rem em `max-width: 1000px`); base para SplitText no título da hero. |
| `h3` | Dentro de `.hero-copy`, `.about-header`, `.outro` | `font-size: 3rem` (2rem em media query); base para SplitText em copy e títulos. |

---

## Hero

| Classe / contexto | Onde está no TSX | Propósito |
|-------------------|-------------------|-----------|
| `.hero` | `className="hero"` na section | Container da hero. Usado em media query (`.hero { z-index: 2 }`) em viewports menores. |
| `.hero-img` | Wrapper da imagem principal | `position: absolute`, centralizado com `translate(-50%, -50%)`, `overflow: hidden`. `will-change: transform, opacity, width, height` para animação GSAP (scale, fade, etc.). |
| `.hero-header` | Bloco do título (h1) | `position: absolute`, full size, padding, flex alinhado embaixo. `will-change` para animação de entrada/saída. |
| `.hero-copy` | Bloco do subtítulo (h3) | Idem `.hero-header`; texto secundário da hero. |
| `.hero-header h1` | Conteúdo do título | Largura 75%; alvo principal para SplitText e animação de texto. |
| `.hero-copy h3` | Conteúdo do copy | Largura 50%; alvo para SplitText ou fade. |

---

## About

| Classe ou ID | Onde está no TSX | Propósito |
|--------------|------------------|-----------|
| `.about` | `className="about"` na section | `margin-top: 270svh` posiciona a seção no scroll; `overflow: hidden` evita barra horizontal. Container para ScrollTrigger. |
| `.about-images` | Container das 4 colunas de imagens | Flex `justify-content: space-between`, `will-change: transform`; alvo para ScrollTrigger/anim do conjunto das colunas. |
| `.about-imgs-col` | Cada coluna (4x) | Coluna flex vertical, `height: 125%`, `justify-content: space-around`, `will-change: transform`; animação por coluna (entrada por eixo). |
| `.about-imgs-col .img` | Cada item de imagem dentro da coluna | Tamanho fixo (125px), `border-radius`, `overflow: hidden`; possível alvo para scale/opacity com GSAP. |
| `#about-imgs-col-1` … `#about-imgs-col-4` | IDs em cada `.about-imgs-col` | Estado inicial em CSS com `transform` (translateY/translateX) para entrada; GSAP/ScrollTrigger anima para posição final (ex.: `x: 0, y: 0`). Colunas 1 e 4: translateY(1000px); 2 e 3: translateX(±225px) + translateY(500px). |
| `.about-header` | Texto central da seção about | `position: absolute`, centralizado com `translate(-50%, -50%)`, `width: 40%`; alvo para SplitText ou fade. |

---

## Outro

| Classe | Onde está no TSX | Propósito |
|--------|-------------------|-----------|
| `.outro` | `className="outro"` na section | Section final; flex center, `background-color: #cecec61b`; seção de fechamento. |
| `.outro h3` | Texto da section | Largura 35%; alvo para texto animado (SplitText ou fade). |

---

## Notas para animações

- **`will-change`:** Usado em `.hero-img`, `.hero-header`, `.hero-copy` (`transform`, `opacity`, `width`, `height`), em `.about-images` e `.about-imgs-col` (`transform`) para avisar o browser que essas propriedades serão animadas, melhorando performance.
- **IDs das colunas about:** `#about-imgs-col-1` a `#about-imgs-col-4` são os alvos naturais para ScrollTrigger (entrada das colunas ao scroll); o CSS define o estado inicial, o GSAP anima para o estado final.
- **SplitText:** Os blocos de texto mais indicados para SplitText são: `.hero-header h1`, `.hero-copy h3`, `.about-header` (e o h3 dentro), e `.outro h3`.
- **Media query (max-width: 1000px):** Ajusta tamanhos de fonte, z-index da hero, largura dos blocos e transforms das colunas about; ao implementar animações, considerar esses breakpoints para ScrollTrigger e tweens.
