import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { clinica } from './src/config/clinica';
import { headTags } from './src/lib/seo';

/** Injeta title, metas, Open Graph, JSON-LD e cores do config no HTML estático (bom para SEO e sem flash). */
const clinicaHead = (): Plugin => ({
  name: 'clinica-head',
  transformIndexHtml: (html) => html.replace('<!--clinica-head-->', headTags(clinica)),
});

export default defineConfig({ plugins: [react(), tailwindcss(), clinicaHead()] });
