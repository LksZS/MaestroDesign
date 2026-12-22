# MAESTRO DESIGN — site imersivo (React + Vite + TS)

## Instalação, execução e build

```bash
npm install
npm run dev       # desenvolvimento
npm run build     # build de produção → dist/index.html
npm run preview   # servir o build localmente
```

## Estrutura de pastas

```
src/
├─ theme/tokens.ts            ← TOKENS: cores, fontes, tipografia fluida, espaçamento, easings
├─ index.css                  ← @theme do Tailwind (espelha tokens), @font-face, grain, glow-border
├─ providers/LenisProvider    ← smooth scroll (Lenis) ↔ Framer Motion (frame) ↔ GSAP ScrollTrigger
├─ hooks/useMedia.ts          ← media queries (touch, desktop, reduced-motion)
├─ assets/figure.{avif,webp}  ← personagem recortado (alpha) — troque aqui a figura
├─ components/
│  ├─ Cursor                  ← cursor customizado com glow e estados (link / label / down)
│  ├─ Grain                   ← grain animado (desktop, sem reduced-motion)
│  ├─ Preloader               ← "MAESTRO" revela → figura → cortina
│  ├─ SectionTransition       ← clip-path reveal / cortina com blur / troca de fundo
│  ├─ Magnetic, SpotlightCard, BlurReveal, GradientText, Figure, ProjectArt, Navbar
└─ sections/
   ├─ Hero (+ HeroGlow WebGL lazy)  ← 4 camadas, parallax mouse/giroscópio, pin no scroll
   ├─ Manifesto   ← texto que se preenche palavra por palavra (scrub)
   ├─ Services    ← spotlight + tilt 3D + borda glow
   ├─ Portfolio   ← pin + scroll horizontal (desktop) / carrossel swipe (mobile)
   ├─ Process     ← timeline com linha azul desenhada pelo scroll
   ├─ Numbers     ← contadores ao entrar na viewport
   ├─ Contact     ← "design" gigante, botão magnético, formulário
   └─ Footer      ← marquee infinito outline (acelera com o scroll)
```

## Onde ajustar a identidade visual

- Cores, fontes, easings: `src/theme/tokens.ts` **e** bloco `@theme` em `src/index.css`.
- Textos: constantes no topo de cada seção (`TEXT`, `SERVICES`, `PROJECTS`, `STEPS`, `STATS`).
- Profundidade do parallax: constantes `useTransform` em `Hero.tsx`.
- Cor/forma dos fachos de luz: `Hero.tsx` (fallback CSS) e `HeroGlow.tsx` (shader).
- Figura: `src/assets/figure.*` (PNG/WebP com transparência, ~11:9).

## Performance e acessibilidade

- Seções abaixo do hero são carregadas com `React.lazy`; Three.js só em desktop com WebGL.
- Animações de scroll usam transform/opacity (blur apenas na entrada das letras).
- Marquee e WebGL pausam fora da viewport.
- `prefers-reduced-motion`: sem Lenis, pin, parallax, grain, marquee e WebGL.
- Mobile: sem cursor customizado, sem grain, giroscópio no hero, portfólio vira carrossel.
