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
    accentHex: '#4caf50',
    badgeClass: 'bg-[#2e7d32] text-[#ecfdf5]',
    borderHex: '#4caf50',
    barClass: 'bg-[#4caf50]',
  },
  {
    id: 'A2',
    name: 'Cavernas',
    label: 'A2 — Cavernas',
    cefrTitle: 'Básico (A2)',
    description: 'Rotinas práticas, viagens, tempo e separação.',
    accentHex: '#38bdf8',
    badgeClass: 'bg-[#0369a1] text-[#e0f2fe]',
    borderHex: '#38bdf8',
    barClass: 'bg-[#38bdf8]',
  },
  {
    id: 'B1',
    name: 'Selva',
    label: 'B1 — Selva',
    cefrTitle: 'Intermediário (B1)',
    description: 'Trabalho, opiniões, nuances e sentidos idiomáticos.',
    accentHex: '#84cc16',
    badgeClass: 'bg-[#3f6212] text-[#ecfccb]',
    borderHex: '#84cc16',
    barClass: 'bg-[#84cc16]',
  },
  {
    id: 'B2',
    name: 'Hallow',
    label: 'B2 — Hallow',
    cefrTitle: 'Int. Superior (B2)',
    description: 'Argumentação precisa, conceitos abstratos e fluência.',
    accentHex: '#e879f9',
    badgeClass: 'bg-[#701a75] text-[#fae8ff]',
    borderHex: '#e879f9',
    barClass: 'bg-[#e879f9]',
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
      hex: '#4caf50',
      textClass: 'text-[#86efac]',
      barClass: 'bg-[#4caf50]',
      btnClass: 'pixel-btn-green',
      badgeClass: 'bg-[#2e7d32] text-white',
      highlightClass: 'bg-[#4caf50]/25 text-[#bbf7d0] border-b-2 border-[#4caf50]',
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
      hex: '#38bdf8',
      textClass: 'text-[#7dd3fc]',
      barClass: 'bg-[#38bdf8]',
      btnClass: 'pixel-btn-blue',
      badgeClass: 'bg-[#0369a1] text-white',
      highlightClass: 'bg-[#38bdf8]/25 text-[#bae6fd] border-b-2 border-[#38bdf8]',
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
      hex: '#c084fc',
      textClass: 'text-[#e9d5ff]',
      barClass: 'bg-[#a855f7]',
      btnClass: 'pixel-btn-purple',
      badgeClass: 'bg-[#6b21a8] text-white',
      highlightClass: 'bg-[#a855f7]/30 text-[#f3e8ff] border-b-2 border-[#c084fc]',
    },
    units: phrasalVerbsUnits,
  },
];

export const TRACKS_MAP = Object.fromEntries(TRACKS.map((t) => [t.id, t]));
