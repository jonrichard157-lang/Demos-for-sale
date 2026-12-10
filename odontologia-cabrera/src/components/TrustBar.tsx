import { clinica } from '../config/clinica';
import { Icon } from './ui/Icon';
import { Reveal } from './ui/Reveal';

export function TrustBar() {
  return (
    <section aria-label={clinica.textos.geral.rotuloDiferenciais} className="border-y border-rosa-pastel bg-rosa-pastel/45">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-7 px-5 py-9 sm:px-8 lg:grid-cols-4">
        {clinica.textos.confianca.itens.map((item, i) => (
          <Reveal as="li" key={item.titulo} delay={i * 80} className="flex flex-col gap-2 sm:flex-row sm:gap-3">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-creme text-vinho"><Icon name={item.icone} className="size-5" /></span>
            <span>
              <span className="block font-semibold leading-snug">{item.titulo}</span>
              <span className="block text-sm leading-snug text-vinho-escuro/75">{item.texto}</span>
            </span>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
