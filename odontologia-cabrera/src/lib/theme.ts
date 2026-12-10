import type { ClinicaConfig } from '../types/clinica';

const kebab = (s: string) => s.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);

/** Converte cores e fontes do config em CSS custom properties para o :root. */
export function themeCss(c: ClinicaConfig): string {
  const vars = Object.entries(c.cores).map(([k, v]) => `--${kebab(k)}:${v};`);
  vars.push(`--font-titulo:${c.marca.fontes.titulo};`, `--font-corpo:${c.marca.fontes.corpo};`);
  return `:root{${vars.join('')}}`;
}
