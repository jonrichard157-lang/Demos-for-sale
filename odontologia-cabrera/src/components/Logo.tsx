import { clinica } from '../config/clinica';

/** Logo em texto: o trecho `nomeDestaque` aparece em itálico. */
export function Logo({ onDark = false }: { onDark?: boolean }) {
  const { nome, nomeDestaque, posicionamento } = clinica.marca;
  const [antes, depois] = nome.split(nomeDestaque);
  return (
    <span className="flex flex-col leading-none">
      <span className={`font-serif text-[1.35rem] sm:text-2xl ${onDark ? 'text-creme' : 'text-vinho-escuro'}`}>
        {antes}<em className={`italic ${onDark ? 'text-rosa' : 'text-vinho'}`}>{nomeDestaque}</em>{depois}
      </span>
      <span className={`mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.24em] ${onDark ? 'text-rosa-pastel' : 'text-vinho'}`}>{posicionamento}</span>
    </span>
  );
}
