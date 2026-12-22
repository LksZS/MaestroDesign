import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionTransition from '../components/SectionTransition';
import Magnetic from '../components/Magnetic';
import BlurReveal from '../components/BlurReveal';
import GradientText from '../components/GradientText';
import { usePrefersReducedMotion } from '../hooks/useMedia';

function Field({ label, name, type = 'text', textarea = false }: { label: string; name: string; type?: string; textarea?: boolean }) {
  const common =
    'peer w-full border-0 border-b border-ink/25 bg-transparent pb-3 pt-6 font-display text-xl outline-none transition-colors placeholder-transparent focus:border-volt';
  return (
    <label className="relative block">
      {textarea ? (
        <textarea name={name} required rows={3} placeholder={label} className={`${common} resize-none`} />
      ) : (
        <input name={name} type={type} required placeholder={label} className={common} />
      )}
      <span className="pointer-events-none absolute left-0 top-1 text-xs uppercase tracking-[0.2em] text-ink/50 transition-all peer-placeholder-shown:top-6 peer-placeholder-shown:text-base peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-1 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-[0.2em] peer-focus:text-volt">
        {label}
      </span>
    </label>
  );
}

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['25%', '0%']);
  const [sent, setSent] = useState(false);

  return (
    <SectionTransition id="contato" variant="clip" tone="paper">
      <div ref={ref} className="relative overflow-hidden px-5 pt-[clamp(6rem,14vw,14rem)] sm:px-8 lg:px-12">
        <div className="relative z-10 mx-auto grid max-w-[1600px] gap-16 lg:grid-cols-2">
          <div>
            <p className="mb-6 font-display text-xs uppercase tracking-[0.3em] text-volt">(06) — Contato</p>
            <BlurReveal
              text="Vamos reger algo extraordinário."
              className="font-display text-[clamp(2.6rem,6.4vw,6.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]"
            />
            <p className="mt-6 max-w-md text-ink/65">
              Conte sobre seu projeto. Respondemos em até 48h com um primeiro olhar —{' '}
              <a href="mailto:ola@maestro.design" className="underline decoration-volt underline-offset-4">
                ola@maestro.design
              </a>
            </p>
          </div>

          {sent ? (
            <div className="flex items-center">
              <p className="font-display text-[clamp(1.8rem,3.5vw,3.2rem)] font-bold leading-tight tracking-[-0.03em]">
                Recebido. <GradientText>A orquestra já está afinando.</GradientText>
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true); // ► troque por fetch() para seu endpoint/serviço de e-mail
              }}
              className="flex flex-col gap-6"
            >
              <Field label="Nome" name="nome" />
              <Field label="E-mail" name="email" type="email" />
              <Field label="Sobre o projeto" name="mensagem" textarea />
              <div className="mt-6 flex items-center justify-between gap-6">
                <p className="max-w-[14rem] text-xs uppercase tracking-[0.2em] text-ink/50">
                  Sem spam. Só música boa.
                </p>
                <Magnetic strength={0.45}>
                  <button
                    type="submit"
                    data-cursor
                    className="flex h-32 w-32 items-center justify-center rounded-full bg-ink font-display text-sm uppercase tracking-[0.2em] text-paper shadow-[0_20px_60px_-15px_rgba(47,107,255,0.8)] transition-colors duration-500 hover:bg-volt sm:h-40 sm:w-40"
                  >
                    Enviar ↗
                  </button>
                </Magnetic>
              </div>
            </form>
          )}
        </div>

        {/* "design" gigante */}
        <motion.div
          aria-hidden
          style={{ y }}
          className="pointer-events-none relative mt-10 select-none text-center font-display font-light lowercase tracking-[-0.06em] sm:mt-0"
          // margem negativa compensa o line-height maior (necessário para o gradiente cobrir o "g")
          
        >
          <span
            className="gradient-text block leading-[1.12]"
            style={{ fontSize: 'clamp(7rem, 30vw, 44rem)', marginBottom: 'calc(clamp(7rem, 30vw, 44rem) * -0.16)' }}
          >
            design
          </span>
        </motion.div>
      </div>
    </SectionTransition>
  );
}
