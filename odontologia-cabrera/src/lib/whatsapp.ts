import { clinica } from '../config/clinica';

/** Gera o link wa.me a partir do número do config + mensagem contextual. */
export function whatsappLink(mensagem: string, numero = clinica.agendamento.whatsapp.numero): string {
  return `https://wa.me/${numero.replace(/\D/g, '')}?text=${encodeURIComponent(mensagem)}`;
}
