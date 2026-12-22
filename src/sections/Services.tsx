import SectionTransition from '../components/SectionTransition';
import SpotlightCard from '../components/SpotlightCard';
import BlurReveal from '../components/BlurReveal';
import GradientText from '../components/GradientText';

// ► Edite os serviços aqui
const SERVICES = [
  {
    n: '01',
    title: 'Branding & Identidade',
    text: 'Estratégia, naming, sistemas visuais e guidelines que dão voz e presença à marca.',
    tags: ['Estratégia', 'Logo', 'Sistema'],
  },
  {
    n: '02',
    title: 'Interfaces & Digital',
    text: 'Sites e produtos digitais com UX precisa, performance e estética editorial.',
    tags: ['UI/UX', 'Web', 'Design system'],
  },
  {
    n: '03',
    title: 'Motion & 3D',
    text: 'Animação, shaders e universos em 3D que transformam marcas em experiências vivas.',
    tags: ['Motion', 'WebGL', 'Vídeo'],
  },
  {
    n: '04',
    title: 'Direção de Arte',
    text: 'Campanhas, lançamentos e conteúdo com uma linguagem visual consistente e memorável.',
    tags: ['Campanha', 'Social', 'Foto'],
  },
];

export default function Services() {
  return (
    <SectionTransition id="servicos" variant="clip" tone="paper" className="px-5 py-[clamp(6rem,14vw,14rem)] sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1600px]">
        <p className="mb-6 font-display text-xs uppercase tracking-[0.3em] text-volt">(02) — Serviços</p>
        <BlurReveal
          text="O que afinamos para sua marca."
          className="max-w-[16ch] font-display text-[clamp(2.6rem,7vw,7rem)] font-extrabold leading-[0.95] tracking-[-0.04em]"
        />
        <p className="mt-6 max-w-xl text-[clamp(1rem,1.1vw,1.2rem)] leading-relaxed text-ink/70">
          Quatro frentes, uma só regência. Do conceito ao <GradientText>último frame</GradientText> — tudo desenhado
          para soar como uma única obra.
        </p>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICES.map((s, i) => (
            <SpotlightCard key={s.n} index={i} className="min-h-[24rem]">
              <article className="flex h-full min-h-[24rem] flex-col justify-between p-7">
                <div className="flex items-start justify-between">
                  <span className="font-display text-sm tracking-widest text-volt">{s.n}</span>
                  <span
                    aria-hidden
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-volt group-hover:bg-volt group-hover:text-white"
                  >
                    ↗
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-[clamp(1.6rem,2.2vw,2.3rem)] font-bold leading-[1.02] tracking-[-0.03em]">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/65">{s.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.tags.map((t) => (
                      <li key={t} className="rounded-full border border-ink/15 px-3 py-1 text-[0.7rem] uppercase tracking-widest">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </SectionTransition>
  );
}
