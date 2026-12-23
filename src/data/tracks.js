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
    accentHex: '#22A046',
    badgeClass: 'bg-[#22A046] text-white',
    headerTintClass: 'bg-[#E2F9E8] dark:bg-[#10301C]',
    borderHex: '#22A046',
    barClass: 'bg-[#22A046]',
  },
  {
    id: 'A2',
    name: 'Cavernas',
    label: 'A2 — Cavernas',
    cefrTitle: 'Básico (A2)',
    description: 'Rotinas práticas, viagens, tempo e separação.',
    accentHex: '#1C84D6',
    badgeClass: 'bg-[#1C84D6] text-white',
    headerTintClass: 'bg-[#E0F2FE] dark:bg-[#0D2742]',
    borderHex: '#1C84D6',
    barClass: 'bg-[#1C84D6]',
  },
  {
    id: 'B1',
    name: 'Selva',
    label: 'B1 — Selva',
    cefrTitle: 'Intermediário (B1)',
    description: 'Trabalho, opiniões, nuances e sentidos idiomáticos.',
    accentHex: '#65A30D',
    badgeClass: 'bg-[#65A30D] text-white',
    headerTintClass: 'bg-[#ECFCCB] dark:bg-[#1E2E0C]',
    borderHex: '#65A30D',
    barClass: 'bg-[#65A30D]',
  },
  {
    id: 'B2',
    name: 'Hallow',
    label: 'B2 — Hallow',
    cefrTitle: 'Int. Superior (B2)',
    description: 'Argumentação precisa, conceitos abstratos e fluência.',
    accentHex: '#8B3DFF',
    badgeClass: 'bg-[#8B3DFF] text-white',
    headerTintClass: 'bg-[#F3E8FF] dark:bg-[#241242]',
    borderHex: '#8B3DFF',
    barClass: 'bg-[#8B3DFF]',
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
      hex: '#22A046',
      textClass: 'text-[#167A34] dark:text-[#7EE39B]',
      barClass: 'bg-[#22A046]',
      btnClass: 'btn-green',
      badgeClass: 'bg-[#22A046] text-white',
      highlightClass:
        'bg-[#E2F9E8] dark:bg-[#10381F] text-[#0E5924] dark:text-[#8EF0AA] border-b-2 border-[#22A046]',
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
      hex: '#1C84D6',
      textClass: 'text-[#0E64A8] dark:text-[#7CCBFF]',
      barClass: 'bg-[#1C84D6]',
      btnClass: 'btn-blue',
      badgeClass: 'bg-[#1C84D6] text-white',
      highlightClass:
        'bg-[#E0F2FE] dark:bg-[#0D2B4A] text-[#0A4A7D] dark:text-[#93D5FF] border-b-2 border-[#1C84D6]',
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
      hex: '#8B3DFF',
      textClass: 'text-[#6820D6] dark:text-[#D0A6FF]',
      barClass: 'bg-[#8B3DFF]',
      btnClass: 'btn-purple',
      badgeClass: 'bg-[#8B3DFF] text-white',
      highlightClass:
        'bg-[#F3E8FF] dark:bg-[#2A144D] text-[#5517B5] dark:text-[#DFBFFF] border-b-2 border-[#8B3DFF]',
    },
    units: phrasalVerbsUnits,
  },
];

export const TRACKS_MAP = Object.fromEntries(TRACKS.map((t) => [t.id, t]));
