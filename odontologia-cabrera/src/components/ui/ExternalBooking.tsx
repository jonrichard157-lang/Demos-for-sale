import { clinica } from '../../config/clinica';
import { Icon } from './Icon';

/**
 * Segundo canal de agendamento (plataforma externa).
 * Controlado por `agendamento.plataformaExterna.ativo` — desligado, não renderiza nada.
 */
export function ExternalBooking({ className = '' }: { className?: string }) {
  const p = clinica.agendamento.plataformaExterna;
  if (!p.ativo || !p.url) return null;
  return (
    <a href={p.url} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-12 items-center gap-2 rounded-full border border-current px-6 py-3 font-semibold ${className}`}>
      <Icon name="calendar" className="size-5" />
      {p.rotulo}
      <span className="sr-only">{p.nome} {clinica.textos.geral.abreEmNovaAba}</span>
    </a>
  );
}
