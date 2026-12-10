import { clinica } from '../config/clinica';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

export function FirstVisit() {
  const t = clinica.textos.primeiraConsulta;
  return (
    <section id="primeira-consulta" aria-labelledby="pc-title" className="bg-rosa-pastel/50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="pc-title" eyebrow={t.eyebrow} title={t.titulo} watermark={t.marcaDagua} />
        <ol className="relative grid gap-8 lg:grid-cols-4 lg:gap-6">
          <span aria-hidden="true" className="absolute top-0 bottom-0 left-[1.45rem] w-px bg-rosa lg:top-[1.45rem] lg:right-[12%] lg:bottom-auto lg:left-[12%] lg:h-px lg:w-auto" />
          {t.passos.map((p, i) => (
            <Reveal as="li" key={p.titulo} delay={i * 110} className="relative flex gap-5 lg:flex-col lg:items-center lg:text-center">
              <span className="relative z-10 inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-rosa bg-creme font-serif text-xl italic text-vinho">{i + 1}</span>
              <div>
                <h3 className="text-xl">{p.titulo}</h3>
                <p className="mt-1.5 text-vinho-escuro/80">{p.descricao}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
