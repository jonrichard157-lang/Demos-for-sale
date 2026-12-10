import { clinica } from '../config/clinica';
import { Arcs } from './ui/Arcs';
import { Icon } from './ui/Icon';
import { Picture } from './ui/Picture';
import { RichText } from './ui/RichText';
import { WhatsAppButton } from './ui/WhatsAppButton';
import { ExternalBooking } from './ui/ExternalBooking';

export function Hero() {
  const h = clinica.textos.hero;
  return (
    <section id="topo" aria-labelledby="hero-title" className="relative overflow-hidden pt-24 pb-14 sm:pt-32 lg:pt-36 lg:pb-24">
      <Arcs className="absolute -right-40 -top-10 w-[640px] opacity-90 sm:-right-24 lg:w-[880px]" rings={7} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="rise mb-5 inline-flex items-center gap-2 rounded-full bg-rosa-pastel px-4 py-1.5 text-[0.8rem] font-semibold text-vinho">
            <Icon name="pin" className="size-4" />{h.eyebrow}
          </p>
          <h1 id="hero-title" className="rise text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-[5.25rem]" style={{ '--d': '80ms' } as React.CSSProperties}>
            <RichText text={h.titulo} />
          </h1>
          <p className="rise mt-6 max-w-xl text-lg text-vinho-escuro/80 sm:text-xl" style={{ '--d': '160ms' } as React.CSSProperties}>{h.subtitulo}</p>
          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ '--d': '240ms' } as React.CSSProperties}>
            <WhatsAppButton message={h.mensagemWhatsApp} label={h.ctaPrimario} className="text-lg" />
            <a href="#especialidades" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-vinho/30 px-6 py-3 font-semibold transition-colors hover:border-vinho hover:bg-rosa-pastel/60">
              {h.ctaSecundario}<Icon name="arrow" className="size-4" />
            </a>
            <ExternalBooking />
          </div>
        </div>

        <div className="rise relative mx-auto w-full max-w-md lg:max-w-none" style={{ '--d': '200ms' } as React.CSSProperties}>
          <div className="absolute -inset-3 -z-0 rounded-t-[999px] rounded-b-[2rem] bg-rosa-pastel" aria-hidden="true" />
          {/* FOTO: as duas dentistas juntas — vertical 4:5 */}
          <Picture img={h.foto} eager sizes="(min-width: 1024px) 40vw, 90vw" className="relative rounded-t-[999px] rounded-b-[1.75rem]" />
          <div className="absolute -bottom-6 left-1/2 w-[88%] -translate-x-1/2 rounded-2xl bg-creme/95 px-5 py-3.5 shadow-[0_18px_40px_-20px_var(--vinho)] backdrop-blur sm:left-auto sm:right-[-1rem] sm:w-auto sm:translate-x-0">
            <p className="flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-vinho"><Icon name="shield" className="size-4" />{h.seloRotulo}</p>
            <ul className="mt-1.5 space-y-0.5 text-[0.8rem] sm:text-sm">
              {clinica.profissionais.map((p) => (
                <li key={p.registro}><span className="font-semibold">{p.nome}</span> · <span className="whitespace-nowrap">{p.registro}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
