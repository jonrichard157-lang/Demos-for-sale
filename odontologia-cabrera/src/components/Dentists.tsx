import { clinica } from '../config/clinica';
import { Arcs } from './ui/Arcs';
import { Picture } from './ui/Picture';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { WhatsAppButton } from './ui/WhatsAppButton';
import { Icon } from './ui/Icon';

/** As duas profissionais como dupla — sem CTA individual (agenda única da clínica). */
export function Dentists() {
  const t = clinica.textos.dentistas;
  return (
    <section id="dentistas" aria-labelledby="dent-title" className="relative overflow-hidden bg-rosa-pastel/50 py-20 sm:py-28">
      <Arcs className="absolute -left-48 bottom-0 w-[620px] opacity-70" color="var(--creme)" rings={6} />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="dent-title" eyebrow={t.eyebrow} title={t.titulo} watermark={t.marcaDagua} subtitle={t.subtitulo} />
        <ul className="grid gap-10 sm:grid-cols-2 lg:gap-14">
          {clinica.profissionais.map((p, i) => (
            <Reveal as="li" key={p.registro} delay={i * 120} className={i % 2 ? 'sm:mt-16' : ''}>
              <article>
                {/* FOTO: retrato individual da profissional — 4:5 */}
                <Picture img={p.foto} sizes="(min-width: 640px) 45vw, 90vw" className="rounded-t-[999px] rounded-b-[1.75rem]" />
                <h3 className="mt-6 text-3xl">{p.nome}</h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-[0.16em] text-vinho">{p.registro}</p>
                <p className="mt-3 text-vinho-escuro/80">{p.bio}</p>
              </article>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mx-auto mt-14 flex max-w-3xl flex-col items-center gap-5 rounded-[1.75rem] bg-creme p-7 text-center sm:flex-row sm:text-left">
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-rosa-pastel text-vinho"><Icon name="heart" /></span>
          <p className="flex-1">{t.notaConjunta}</p>
          <WhatsAppButton message={t.mensagemWhatsApp} label={t.cta} className="shrink-0" />
        </Reveal>
      </div>
    </section>
  );
}
