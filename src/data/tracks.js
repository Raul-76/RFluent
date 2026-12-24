import { grammarUnits } from './grammar.js';
import { wordsUnits } from './words.js';
import { phrasalVerbsUnits } from './phrasalVerbs.js';

export const CEFR_BIOMES = [
  {
    id: 'A1',
    name: 'Floresta',
    label: 'A1 — Floresta',
    cefrTitle: 'Iniciante (A1)',
    description: 'Vocabulário e ações essenciais do cotidiano.',
    accentHex: '#4dbf42',
    badgeClass: 'bg-[#196b2b] text-[#e7ffe4]',
    borderHex: '#4dbf42',
    barClass: 'bg-[#2a9636]',
  },
  {
    id: 'A2',
    name: 'Cavernas',
    label: 'A2 — Cavernas',
    cefrTitle: 'Básico (A2)',
    description: 'Rotinas práticas, viagens, tempo e separação.',
    accentHex: '#4cb8f0',
    badgeClass: 'bg-[#125894] text-[#e0f6ff]',
    borderHex: '#4cb8f0',
    barClass: 'bg-[#1f87cc]',
  },
  {
    id: 'B1',
    name: 'Selva',
    label: 'B1 — Selva',
    cefrTitle: 'Intermediário (B1)',
    description: 'Trabalho, opiniões, nuances e sentidos idiomáticos.',
    accentHex: '#98d438',
    badgeClass: 'bg-[#3a6b18] text-[#effcd4]',
    borderHex: '#98d438',
    barClass: 'bg-[#62a322]',
  },
  {
    id: 'B2',
    name: 'Hallow',
    label: 'B2 — Hallow',
    cefrTitle: 'Int. Superior (B2)',
    description: 'Argumentação precisa, conceitos abstratos e fluência.',
    accentHex: '#c176f5',
    badgeClass: 'bg-[#5a228c] text-[#f6e3ff]',
    borderHex: '#c176f5',
    barClass: 'bg-[#8c3fd1]',
  },
];

export const CEFR_BIOMES_MAP = Object.fromEntries(
  CEFR_BIOMES.map((b) => [b.id, b])
);

export const TRACKS = [
  {
    id: 'grammar',
    slotNumber: 1,
    shortName: 'Gramática',
    name: 'Gramática Básica (A1–A2)',
    tagline: 'Livro de Magias • Estrutura do inglês sem decoreba',
    description:
      'Do verb to be aos modal verbs: regras diretas para brasileiros, tabelas visuais e missões interativas.',
    badge: 'A1–A2',
    icon: 'spellbook',
    hasCefrBiomes: false,
    sourcesInfo: {
      title: 'Referência Pedagógica (A1–A2)',
      summary:
        'Progressão estrutural alinhada ao Quadro Comum Europeu (CEFR A1–A2) e dificuldades típicas de falantes de português brasileiro.',
      sources: ['CEFR Grammar Progression (A1–A2)', 'Cambridge English Grammar Profile'],
    },
    accent: {
      hex: '#4dbf42',
      textClass: 'text-[#196b2b] dark:text-[#9bf06b]',
      barClass: 'bg-[#2a9636]',
      btnClass: 'pixel-btn-green',
      badgeClass: 'bg-[#196b2b] text-[#e7ffe4]',
      highlightClass:
        'bg-[#2a9636]/20 dark:bg-[#2a9636]/35 text-[#0e401d] dark:text-[#c9ffba] border-b-2 border-[#2a9636]',
    },
    units: grammarUnits.map((u) => ({
      ...u,
      cefr: u.unitNumber <= 4 ? 'A1' : 'A2',
      biome: u.unitNumber <= 4 ? 'Floresta' : 'Cavernas',
    })),
  },
  {
    id: 'words',
    slotNumber: 2,
    shortName: 'Palavras',
    name: 'Palavras Mais Usadas',
    tagline: 'Pergaminho CEFR (A1–B2) • Core Vocabulary',
    description:
      'Vocabulário essencial nivelado por biomas CEFR (A1 Floresta até B2 Hallow) sem repetições entre níveis.',
    badge: 'CEFR A1–B2',
    icon: 'scroll',
    hasCefrBiomes: true,
    sourcesInfo: {
      title: 'Fontes Linguísticas Oficiais (CEFR)',
      summary:
        'A classificação por níveis A1, A2, B1 e B2 segue o padrão CEFR baseado nas listas oficiais de alta frequência e aquisição de vocabulário:',
      sources: [
        'Oxford 3000™ (A1–B2 — palavras-núcleo de maior frequência)',
        'Oxford 5000™ (expansão B2 de alta precisão acadêmica e profissional)',
        'Cambridge English Vocabulary Profile (EVP — CEFR A1–B2)',
      ],
    },
    accent: {
      hex: '#4cb8f0',
      textClass: 'text-[#125894] dark:text-[#b5ebff]',
      barClass: 'bg-[#1f87cc]',
      btnClass: 'pixel-btn-blue',
      badgeClass: 'bg-[#125894] text-[#e0f6ff]',
      highlightClass:
        'bg-[#1f87cc]/20 dark:bg-[#1f87cc]/35 text-[#0b335c] dark:text-[#c8f0ff] border-b-2 border-[#1f87cc]',
    },
    units: wordsUnits,
  },
  {
    id: 'phrasalVerbs',
    slotNumber: 3,
    shortName: 'Phrasal Verbs',
    name: 'Phrasal Verbs Mais Usados',
    tagline: 'Poção Idiomática (CEFR A1–B2) • Literal vs. Real',
    description:
      'Do cotidiano A1 ao corporativo B2: sentido literal vs. idiomático e regra explícita de separabilidade.',
    badge: 'CEFR A1–B2',
    icon: 'potion',
    hasCefrBiomes: true,
    sourcesInfo: {
      title: 'Fontes Linguísticas Oficiais (CEFR)',
      summary:
        'A progressão de phrasal verbs de A1 a B2 segue rigorosamente o padrão CEFR e a frequência real em corpora nativos:',
      sources: [
        'Cambridge English Vocabulary Profile (EVP — níveis CEFR A1–B2)',
        'Oxford Phrasal Verbs Dictionary (classificação e separabilidade)',
        'PHaVE List — Garnier & Schmitt (2015, 150 phrasal verbs mais frequentes)',
      ],
    },
    accent: {
      hex: '#c176f5',
      textClass: 'text-[#5a228c] dark:text-[#f2d4ff]',
      barClass: 'bg-[#8c3fd1]',
      btnClass: 'pixel-btn-purple',
      badgeClass: 'bg-[#5a228c] text-[#f6e3ff]',
      highlightClass:
        'bg-[#8c3fd1]/20 dark:bg-[#8c3fd1]/35 text-[#3b1261] dark:text-[#f2d4ff] border-b-2 border-[#8c3fd1]',
    },
    units: phrasalVerbsUnits,
  },
];

export const TRACKS_MAP = Object.fromEntries(TRACKS.map((t) => [t.id, t]));
