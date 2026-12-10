import { clinica } from '../config/clinica';
import { Arcs } from './ui/Arcs';
import { Reveal } from './ui/Reveal';
import { RichText } from './ui/RichText';
import { WhatsAppButton } from './ui/WhatsAppButton';
import { ExternalBooking } from './ui/ExternalBooking';

/** Única faixa em vinho-escuro: contraste máximo perto da conversão. */
export function FinalCta() {
  const t = clinica.textos.ctaFinal;
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-vinho-escuro py-20 text-creme sm:py-28">
      <Arcs className="absolute -bottom-2 left-1/2 w-[900px] max-w-none -translate-x-1/2 opacity-25" color="var(--rosa)" rings={8} />
      <Reveal className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <h2 id="cta-title" className="text-[2.25rem] leading-[1.08] sm:text-6xl">
          <RichText text={t.titulo} emClassName="text-rosa" />
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-rosa-pastel">{t.subtitulo}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <WhatsAppButton message={t.mensagemWhatsApp} label={t.cta} variant="onDark" className="text-lg" />
          <ExternalBooking className="text-creme on-dark" />
        </div>
        <p className="mt-5 text-sm text-rosa-pastel/90">{clinica.agendamento.whatsapp.numeroExibicao}</p>
      </Reveal>
    </section>
  );
}
