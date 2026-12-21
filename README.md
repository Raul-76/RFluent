# LinguaUp — Inglês Gamificado para Brasileiros

Plataforma web interativa e responsiva inspirada no Duolingo para ensinar inglês a falantes de português, unindo **3 trilhas completas de aprendizado** e um **Tutor de IA Contextual**.

🌐 **Acesse online (GitHub Pages):** https://raul-76.github.io/linguaup-ingles/

## Principais Recursos

- **3 Trilhas Unificadas (troca em 1 clique com progresso independente no `localStorage`):**
  1. **Gramática Básica (A1–A2)** — 9 unidades (54 exercícios)
  2. **Palavras Mais Usadas (Core Vocabulary)** — 6 unidades (36 exercícios)
  3. **Phrasal Verbs Mais Usados** — 6 unidades (36 exercícios, com sentido literal vs. idiomático e regra de separação)
- **Gamificação completa:** XP acumulado, ofensiva diária (*streak*), estrelas por unidade, barra de progresso por trilha e opção de ativar/desativar **vidas (corações)**.
- **Fluxo de 2 etapas por unidade:**
  1. **Guia da Lição:** explicação direta em português, tabelas visuais, erros comuns de brasileiros e exemplos com áudio nativo (`Web Speech API`, `en-US`, velocidade normal e lenta `0.7x`).
  2. **Prática Interativa:** 4 tipos de exercícios (múltipla escolha, completar lacuna, montar frase com banco de palavras e associar pares) com feedback imediato animado e efeitos sonoros opcionais.
- **Tutor de IA Contextual:** botão *"Explique meu erro com IA"*, *"Mais exemplos"*, modo *"Pratique sua frase"* e chat livre. Compatível com **Gemini API** (via tela de Configurações ou `.env`) e com **modo local inteligente** pronto para uso imediato sem chave.
- **Visual responsivo:** modo claro/escuro, cards arredondados e botões táteis em relevo 3D.

## Rodando Localmente

```bash
npm install
npm run dev
```

## Deploy no GitHub Pages

O projeto já está configurado com `base: './'` no `vite.config.js` e workflow automático em `.github/workflows/deploy.yml`. Qualquer push na branch `main` gera o build (`dist/`) e publica automaticamente no GitHub Pages.
