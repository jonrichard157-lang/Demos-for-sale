import type { ClinicaConfig } from '../types/clinica';
import { themeCss } from './theme';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function jsonLd(c: ClinicaConfig) {
  const e = c.endereco;
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: c.marca.nome,
    slogan: c.marca.posicionamento,
    description: c.seo.description,
    url: c.seo.url,
    image: new URL(c.seo.ogImage, c.seo.url).href,
    telephone: `+${c.agendamento.whatsapp.numero}`,
    sameAs: [c.contato.instagram.url],
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${e.logradouro} — ${e.referencia}, ${e.complemento}`,
      addressLocality: e.cidade,
      addressRegion: e.uf,
      postalCode: e.cep,
      addressCountry: 'BR',
    },
    geo: { '@type': 'GeoCoordinates', latitude: e.geo.lat, longitude: e.geo.lng },
    medicalSpecialty: c.especialidades.map((s) => s.nome),
    employee: c.profissionais.map((p) => ({ '@type': 'Person', name: p.nome, identifier: p.registro })),
  };
}

/** Tags injetadas no <head> do index.html em build/dev (ver vite.config.ts). */
export function headTags(c: ClinicaConfig): string {
  const s = c.seo;
  const og = new URL(s.ogImage, s.url).href;
  return [
    `<title>${esc(s.title)}</title>`,
    `<meta name="description" content="${esc(s.description)}" />`,
    `<meta name="theme-color" content="${s.themeColor}" />`,
    `<meta name="robots" content="${s.indexar ? 'index, follow' : 'noindex, nofollow'}" />`,
    `<link rel="canonical" href="${s.url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="${s.locale}" />`,
    `<meta property="og:site_name" content="${esc(c.marca.nome)}" />`,
    `<meta property="og:title" content="${esc(s.title)}" />`,
    `<meta property="og:description" content="${esc(s.description)}" />`,
    `<meta property="og:url" content="${s.url}" />`,
    `<meta property="og:image" content="${og}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<link rel="preconnect" href="https://fonts.googleapis.com" />`,
    `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />`,
    `<link rel="stylesheet" href="${c.marca.fontes.googleFontsUrl}" />`,
    `<style>${themeCss(c)}</style>`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd(c)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}
