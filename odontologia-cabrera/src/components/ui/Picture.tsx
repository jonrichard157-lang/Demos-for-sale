import { clinica } from '../../config/clinica';
import type { Imagem } from '../../types/clinica';

/**
 * Imagem com proporção fixa e lazy loading.
 * Sem `src` no config, mostra um PLACEHOLDER identificado com a descrição da foto que entra ali.
 */
export function Picture({ img, className = '', eager = false, sizes = '100vw' }: { img: Imagem; className?: string; eager?: boolean; sizes?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ aspectRatio: img.ratio }}>
      {img.src ? (
        <img
          src={img.src}
          alt={img.alt}
          sizes={sizes}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding="async"
          className="absolute inset-0 size-full object-cover"
        />
      ) : (
        <div role="img" aria-label={img.alt} className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-rosa-pastel via-creme to-rosa-pastel p-6 text-center">
          <svg viewBox="0 0 48 48" className="size-10 text-vinho/50" aria-hidden="true"><circle cx="24" cy="17" r="8" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M8 42c2-9 9-13 16-13s14 4 16 13" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
          <span className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-vinho">{clinica.textos.geral.rotuloPlaceholder}</span>
          <span className="max-w-[26ch] text-sm leading-snug text-vinho-escuro/80">{img.placeholder}</span>
        </div>
      )}
    </div>
  );
}
