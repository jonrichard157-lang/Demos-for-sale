import { whatsappLink } from '../../lib/whatsapp';
import { clinica } from '../../config/clinica';
import { Icon } from './Icon';

type Variant = 'primary' | 'outline' | 'ghost' | 'onDark';

const styles: Record<Variant, string> = {
  // Texto vinho-escuro sobre rosa: contraste AA (rosa sobre creme não passa para texto)
  primary: 'bg-rosa text-vinho-escuro hover:bg-rosa-escuro shadow-[0_10px_30px_-12px_var(--vinho)]',
  outline: 'border border-vinho/30 text-vinho-escuro hover:border-vinho hover:bg-rosa-pastel/60',
  ghost: 'text-vinho underline decoration-rosa underline-offset-4 hover:decoration-vinho px-0!',
  onDark: 'bg-rosa text-vinho-escuro hover:bg-rosa-pastel on-dark',
};

export function WhatsAppButton({ message, label, variant = 'primary', className = '', icon = true }: { message: string; label: string; variant?: Variant; className?: string; icon?: boolean }) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition-colors duration-200 ${styles[variant]} ${className}`}
    >
      {icon && <Icon name="whatsapp" className="size-5" />}
      <span>{label}</span>
      <span className="sr-only">{clinica.textos.geral.abreEmNovaAba}</span>
    </a>
  );
}
