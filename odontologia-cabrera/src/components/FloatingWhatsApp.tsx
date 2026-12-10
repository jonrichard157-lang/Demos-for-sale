import { clinica } from '../config/clinica';
import { whatsappLink } from '../lib/whatsapp';
import { Icon } from './ui/Icon';

export function FloatingWhatsApp() {
  const t = clinica.textos.flutuante;
  return (
    <a
      href={whatsappLink(t.mensagemWhatsApp)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${t.rotulo} ${clinica.textos.geral.abreEmNovaAba}`}
      className="fixed right-4 bottom-4 z-50 inline-flex size-14 items-center justify-center rounded-full bg-vinho text-creme shadow-[0_14px_30px_-10px_var(--vinho-escuro)] ring-4 ring-creme/70 transition-transform duration-200 hover:scale-105 hover:bg-vinho-escuro sm:right-6 sm:bottom-6 sm:size-16"
    >
      <Icon name="whatsapp" className="size-7" />
    </a>
  );
}
