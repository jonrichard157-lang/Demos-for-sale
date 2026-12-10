// Converte fotos de fotos-originais/ para public/img/*.webp
// - corta uma faixa da base (remove o ícone de perfil das capturas do Instagram)
// - enquadra na proporção pedida, priorizando o rosto (topo)
// Uso: npm run imagens
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'fotos-originais';
const OUT = 'public/img';
const CORTE_BASE = 0.07; // 7% inferior
// prefixo do arquivo → proporção (largura/altura)
const ratio = (nome) => (nome.startsWith('esp-') ? 4 / 3 : 4 / 5);

await mkdir(OUT, { recursive: true });
for (const f of await readdir(SRC)) {
  if (!/\.(png|jpe?g|webp)$/i.test(f)) continue;
  const img = sharp(path.join(SRC, f));
  const { width: w, height: h } = await img.metadata();
  const hUtil = Math.round(h * (1 - CORTE_BASE));
  const r = ratio(f);
  let cw = w, ch = Math.round(w / r);
  if (ch > hUtil) { ch = hUtil; cw = Math.round(ch * r); }
  const left = Math.round((w - cw) / 2);
  const out = path.join(OUT, f.replace(/\.\w+$/, '.webp'));
  await img.extract({ left, top: 0, width: cw, height: ch }).webp({ quality: 82 }).toFile(out);
  console.log(`${f} → ${out} (${cw}×${ch})`);
}
