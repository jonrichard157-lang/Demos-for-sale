import { RichText } from './RichText';
import { Reveal } from './Reveal';

interface Props {
  id: string;
  eyebrow: string;
  title: string;
  watermark?: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

/** Título de seção com nome repetido em marca-d'água ao fundo (identidade da marca). */
export function SectionHeading({ id, eyebrow, title, watermark, subtitle, align = 'center' }: Props) {
  const center = align === 'center';
  return (
    <Reveal className={`relative mb-10 sm:mb-14 ${center ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'}`}>
      {watermark && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -top-6 select-none whitespace-nowrap font-serif text-[3.25rem] italic leading-none text-rosa-pastel/70 sm:-top-10 sm:text-[6rem] lg:text-[7.5rem] ${center ? 'left-1/2 -translate-x-1/2' : '-left-1'}`}
        >
          {watermark}
        </span>
      )}
      <p className="relative mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-vinho">{eyebrow}</p>
      <h2 id={id} className="relative text-[2rem] leading-[1.1] sm:text-5xl">
        <RichText text={title} />
      </h2>
      {subtitle && <p className="relative mt-4 text-vinho-escuro/80 sm:text-lg">{subtitle}</p>}
    </Reveal>
  );
}
