/** Elemento gráfico da marca: meio-círculos concêntricos em rosa-pastel. Puramente decorativo. */
export function Arcs({ className = '', rings = 5, color = 'var(--rosa-pastel)' }: { className?: string; rings?: number; color?: string }) {
  return (
    <svg viewBox="0 0 400 200" className={`pointer-events-none ${className}`} aria-hidden="true" focusable="false">
      {Array.from({ length: rings }, (_, i) => {
        const r = 195 - i * (170 / rings);
        return <path key={i} d={`M${200 - r} 200a${r} ${r} 0 0 1 ${r * 2} 0`} fill="none" stroke={color} strokeWidth={i === 0 ? 1.5 : 1.2} />;
      })}
    </svg>
  );
}
