import { clinica } from '../config/clinica';
import { Icon } from './ui/Icon';
import { Picture } from './ui/Picture';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { WhatsAppButton } from './ui/WhatsAppButton';

export function Specialties() {
  const t = clinica.textos.especialidades;
  return (
    <section id="especialidades" aria-labelledby="esp-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="esp-title" eyebrow={t.eyebrow} title={t.titulo} watermark={t.marcaDagua} subtitle={t.subtitulo} />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {clinica.especialidades.map((s, i) => (
            <Reveal as="li" key={s.id} delay={(i % 3) * 90}
              className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-rosa-pastel bg-white/60 p-7 transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-28px_var(--vinho)]">
              {s.imagem && (
                // FOTO opcional da especialidade — 4:3
                <Picture img={s.imagem} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" className="-mx-7 -mt-7 mb-0 rounded-t-[1.75rem]" />
              )}
              <span className={`mb-5 inline-flex size-14 items-center justify-center rounded-t-full rounded-b-2xl bg-rosa-pastel text-vinho transition-colors group-hover:bg-rosa ${s.imagem ? 'relative -mt-7 ring-4 ring-creme' : ''}`}>
                <Icon name={s.icone} className="size-7" />
              </span>
              <h3 className="text-2xl">{s.nome}</h3>
              <p className="mt-2 mb-6 flex-1 text-vinho-escuro/80">{s.descricao}</p>
              <WhatsAppButton message={s.mensagemWhatsApp} label={`${s.cta}: ${s.nome}`} variant="ghost" icon={false} className="self-start min-h-11!" />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
