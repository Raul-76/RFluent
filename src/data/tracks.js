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
    accentHex: '#22C55E',
    badgeClass: 'bg-[#16A34A] text-[#0A0A0A] dark:text-[#0A0A0A]',
    headerTintClass: 'bg-[#E9E9E1] dark:bg-[#141413]',
    borderHex: '#22C55E',
    barClass: 'bg-[#22C55E]',
  },
  {
    id: 'A2',
    name: 'Cavernas',
    label: 'A2 — Cavernas',
    cefrTitle: 'Básico (A2)',
    description: 'Rotinas práticas, viagens, tempo e separação.',
    accentHex: '#3B82F6',
    badgeClass: 'bg-[#3B82F6] text-white',
    headerTintClass: 'bg-[#E9E9E1] dark:bg-[#141413]',
    borderHex: '#3B82F6',
    barClass: 'bg-[#3B82F6]',
  },
  {
    id: 'B1',
    name: 'Selva',
    label: 'B1 — Selva',
    cefrTitle: 'Intermediário (B1)',
    description: 'Trabalho, opiniões, nuances e sentidos idiomáticos.',
    accentHex: '#84CC16',
    badgeClass: 'bg-[#84CC16] text-[#0A0A0A]',
    headerTintClass: 'bg-[#E9E9E1] dark:bg-[#141413]',
    borderHex: '#84CC16',
    barClass: 'bg-[#84CC16]',
  },
  {
    id: 'B2',
    name: 'Hallow',
    label: 'B2 — Hallow',
    cefrTitle: 'Int. Superior (B2)',
    description: 'Argumentação precisa, conceitos abstratos e fluência.',
    accentHex: '#A855F7',
    badgeClass: 'bg-[#A855F7] text-white',
    headerTintClass: 'bg-[#E9E9E1] dark:bg-[#141413]',
    borderHex: '#A855F7',
    barClass: 'bg-[#A855F7]',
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
      hex: '#22C55E',
      textClass: 'text-[#15803D] dark:text-[#86EFAC]',
      barClass: 'bg-[#22C55E]',
      btnClass: 'tm-btn-solid',
      arcadeBtnClass: 'btn-green',
      badgeClass: 'bg-[#16A34A] text-[#0A0A0A]',
      highlightClass:
        'bg-[#DCFCE7] dark:bg-[#122619] text-[#14532D] dark:text-[#86EFAC] border-b border-[#22C55E]',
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
      hex: '#3B82F6',
      textClass: 'text-[#1D4ED8] dark:text-[#93C5FD]',
      barClass: 'bg-[#3B82F6]',
      btnClass: 'tm-btn-solid',
      arcadeBtnClass: 'btn-blue',
      badgeClass: 'bg-[#3B82F6] text-white',
      highlightClass:
        'bg-[#DBEAFE] dark:bg-[#111E36] text-[#1E3A8A] dark:text-[#93C5FD] border-b border-[#3B82F6]',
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
      hex: '#A855F7',
      textClass: 'text-[#6D28D9] dark:text-[#D8B4FE]',
      barClass: 'bg-[#A855F7]',
      btnClass: 'tm-btn-solid',
      arcadeBtnClass: 'btn-purple',
      badgeClass: 'bg-[#A855F7] text-white',
      highlightClass:
        'bg-[#F3E8FF] dark:bg-[#231433] text-[#4C1D95] dark:text-[#D8B4FE] border-b border-[#A855F7]',
    },
    units: phrasalVerbsUnits,
  },
];

export const TRACKS_MAP = Object.fromEntries(TRACKS.map((t) => [t.id, t]));
