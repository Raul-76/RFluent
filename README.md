# RFluent — Aventura 16-Bit de Inglês (CEFR A1–B2)

**RFluent** é uma plataforma web gamificada em **Pixel Art 16-bit (inspirada na estética de Terraria)** para ensinar inglês a falantes de português, unindo **3 trilhas completas**, nivelamento oficial **CEFR (A1 a B2)** e um **Tutor de IA Contextual (NPC Guia)**.

🌐 **Acesse online (GitHub Pages):** https://raul-76.github.io/RFluent/

## Destaques do RFluent

- **Identidade Visual 16-Bit (Terraria):**
  - Logotipo pixel art **RF**luent com emblema dourado/esmeralda e favicon exclusivo **`RF`** em pixel art SVG (`public/favicon.svg`).
  - Painéis translúcidos azul-marinho/índigo (`#1b264f` / `#283b7a`) com `border-radius: 0`, bordas pixeladas em degrau (*stepped pixel borders*), alto contraste WCAG, destaques em dourado (`#f4c542`), verde-grama (`#4caf50`), madeira (`#6b4423`) e corações rubi (`#e53935`).
  - Cenário dinâmico de biomas 2D em pixel art (Dia com nuvens em bloco, ilha flutuante, cabana do Guia, árvores e minérios subterrâneos; Noite estrelada com lua pixelada e vaga-lumes).
  - **Hotbar fixa em 1 clique** (slots 1, 2 e 3 com sprites SVG `image-rendering: pixelated`), baús de lição, estrelas de XP, blocos de inventário clicáveis no *word bank* e **NPC Guia** em caixa de diálogo RPG.
- **Nivelamento CEFR (A1–B2) baseado em fontes linguísticas oficiais:**
  1. **Gramática Básica (A1–A2)** — 9 unidades (54 exercícios).
  2. **Palavras Mais Usadas (CEFR A1–B2)** — 8 unidades (48 palavras únicas sem repetição, 48 exercícios) divididas nos biomas **A1 Floresta**, **A2 Cavernas**, **B1 Selva** e **B2 Hallow**, com base na **Oxford 3000™ / Oxford 5000™** e **Cambridge English Vocabulary Profile (EVP)**.
  3. **Phrasal Verbs Mais Usados (CEFR A1–B2)** — 8 unidades (32 phrasal verbs únicos sem repetição, 48 exercícios) nos mesmos 4 biomas, com sentido literal vs. idiomático e indicação explícita de **separável/inseparável**, com base na **Cambridge EVP**, **Oxford Phrasal Verbs** e **PHaVE List (Garnier & Schmitt, 2015)**.
- **Tutor de IA Contextual (NPC Guia):** *"Explique meu erro com IA"*, *"Mais exemplos"*, modo *"Pratique sua frase"* e chat livre — integrado à **Gemini API** (via Configurações ou `.env`) + **modo local inteligente** sem precisar de chave.

## Rodando Localmente

```bash
npm install
npm run dev
```

## Deploy no GitHub Pages

Configurado com `base: './'` no `vite.config.js` e workflow automático em `.github/workflows/deploy.yml`. Cada push em `main` gera o build (`dist/`) e publica automaticamente em https://raul-76.github.io/RFluent/.
