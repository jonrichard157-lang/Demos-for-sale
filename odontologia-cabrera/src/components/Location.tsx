import { clinica } from '../config/clinica';
import { Icon } from './ui/Icon';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

export function Location() {
  const t = clinica.textos.localizacao;
  const e = clinica.endereco;
  const q = encodeURIComponent(e.mapsQuery);
  return (
    <section id="localizacao" aria-labelledby="loc-title" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id="loc-title" eyebrow={t.eyebrow} title={t.titulo} watermark={t.marcaDagua} />
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
          <Reveal className="flex flex-col gap-8 rounded-[1.75rem] border border-rosa-pastel bg-white/60 p-7 sm:p-9">
            <div className="flex gap-4">
              <Icon name="pin" className="mt-1 size-6 shrink-0 text-vinho" />
              <div>
                <h3 className="text-xl">{t.rotuloEndereco}</h3>
                <address className="mt-2 not-italic text-vinho-escuro/85">
                  {e.logradouro}<br />
                  <strong className="font-semibold">{e.referencia} — {e.complemento}</strong><br />
                  {e.bairro}, {e.cidade}/{e.uf}<br />
                  CEP {e.cep}
                </address>
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-semibold text-vinho underline decoration-rosa underline-offset-4 hover:decoration-vinho">
                  {t.rotuloRota}<Icon name="arrow" className="size-4" /><span className="sr-only">{clinica.textos.geral.abreEmNovaAba}</span>
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <Icon name="clock" className="mt-1 size-6 shrink-0 text-vinho" />
              <div className="flex-1">
                <h3 className="text-xl">{t.rotuloHorarios}</h3>
                <dl className="mt-2 divide-y divide-rosa-pastel">
                  {e.horarios.map((h) => (
                    <div key={h.dias} className="flex justify-between gap-4 py-2">
                      <dt>{h.dias}</dt><dd className="font-semibold">{h.horas}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>
          <Reveal delay={120} className="min-h-[320px] overflow-hidden rounded-[1.75rem] border border-rosa-pastel bg-rosa-pastel">
            <iframe
              title={t.tituloMapa}
              src={`https://www.google.com/maps?q=${q}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full min-h-[320px] border-0"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
