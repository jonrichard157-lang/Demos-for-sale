# Demo — Odontologia Cabrera

Landing page de demonstração (React + TypeScript + Vite + Tailwind CSS v4).

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/
```

## Adaptar para outra clínica

Edite **só** `src/config/clinica.ts`. Os componentes não têm texto, cor ou link próprios.

| Bloco do config | O que controla |
|---|---|
| `marca` | Nome, trecho em itálico do logo, posicionamento, fontes |
| `cores` | Paleta → vira CSS custom properties no `:root` (injetadas no HTML) |
| `profissionais`, `especialidades`, `depoimentos` | Conteúdo das seções |
| `agendamento.whatsapp` | Número único (só dígitos, com DDI) |
| `agendamento.plataformaExterna` | 2º canal de agendamento. Com `ativo: false` nada é renderizado |
| `endereco` | Endereço, `geo` (JSON-LD), consulta do mapa, horários |
| `textos` | Todos os textos de cada seção, incluindo a mensagem de WhatsApp de cada CTA |
| `seo` | Title, description, URL canônica, imagem OG |

Convenções:
- `*palavra*` em títulos vira ênfase em itálico.
- `TEXTO_PROVISORIO` marca conteúdo a confirmar (depoimentos, horários, bios, domínio, crédito do estúdio).
- Imagens com `src: ''` mostram um placeholder com a descrição e a proporção da foto. Coloque os arquivos em `public/img/` e preencha `src` (ex.: `/img/hero.jpg`).

Os links de WhatsApp são gerados por `whatsappLink(mensagem)` em `src/lib/whatsapp.ts`.
Title, metas, Open Graph e JSON-LD (`Dentist`) são injetados no `index.html` em dev e build pelo plugin do `vite.config.ts`.

## Antes de publicar
- Conferir as coordenadas em `endereco.geo` e os horários.
- Trocar os depoimentos por textos reais autorizados.
- Adicionar as fotos e `public/img/og.jpg` (1200×630).
