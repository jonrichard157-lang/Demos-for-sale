import { useRef } from 'react';
import { clinica } from '../config/clinica';
import { Icon } from './ui/Icon';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

/** Carrossel com scroll-snap no mobile; grid de 3 no desktop. Sem bibliotecas. */
export function Testimonials() {
  const t = clinica.textos.depoimentos;
  const track = useRef<HTMLUListElement>(null);
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <section id="depoimentos" aria-labelledby="dep-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="dep-title" eyebrow={t.eyebrow} title={t.titulo} watermark={t.marcaDagua} />
        <ul ref={track} tabIndex={0} aria-label={t.titulo.replace(/\*/g, '')}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0">
          {clinica.depoimentos.map((d, i) => (
            <Reveal as="li" key={i} delay={i * 100} className="w-[85%] shrink-0 snap-center sm:w-[60%] lg:w-auto">
              <figure className="flex h-full flex-col rounded-[1.75rem] border border-rosa-pastel bg-white/60 p-7">
                <span aria-hidden="true" className="font-serif text-6xl leading-none text-rosa">“</span>
                <blockquote className="mt-1 flex-1 font-serif text-lg italic leading-relaxed">{d.texto}</blockquote>
                <figcaption className="mt-6 border-t border-rosa-pastel pt-4 text-sm">
                  <span className="font-semibold">{d.autor}</span> · <span className="text-vinho">{d.detalhe}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
        <div className="mt-6 flex justify-center gap-3 lg:hidden">
          <button type="button" onClick={() => go(-1)} aria-label={t.anterior} className="inline-flex size-12 items-center justify-center rounded-full border border-vinho/30 hover:bg-rosa-pastel">
            <Icon name="arrow" className="size-5 rotate-180" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label={t.proximo} className="inline-flex size-12 items-center justify-center rounded-full border border-vinho/30 hover:bg-rosa-pastel">
            <Icon name="arrow" className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
