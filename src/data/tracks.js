import { grammarUnits } from './grammar.js';
import { wordsUnits } from './words.js';
import { phrasalVerbsUnits } from './phrasalVerbs.js';

export const CEFR_BIOMES = [
  {
    id: 'A1',
    name: 'Base',
    label: 'A1 · Base',
    cefrTitle: 'Iniciante (A1)',
    description: 'Vocabulário nuclear, verbos essenciais e estruturas do dia a dia.',
    accentHex: '#EF4960',
  },
  {
    id: 'A2',
    name: 'Rotina',
    label: 'A2 · Rotina',
    cefrTitle: 'Básico (A2)',
    description: 'Situações práticas, viagens, tempo verbal e separabilidade.',
    accentHex: '#EF4960',
  },
  {
    id: 'B1',
    name: 'Autonomia',
    label: 'B1 · Autonomia',
    cefrTitle: 'Intermediário (B1)',
    description: 'Trabalho, opiniões, nuances de contexto e sentidos idiomáticos.',
    accentHex: '#EF4960',
  },
  {
    id: 'B2',
    name: 'Precisão',
    label: 'B2 · Precisão',
    cefrTitle: 'Int. Superior (B2)',
    description: 'Argumentação clara, vocabulário abstrato e fluência natural.',
    accentHex: '#EF4960',
  },
];

export const CEFR_BIOMES_MAP = Object.fromEntries(
  CEFR_BIOMES.map((b) => [b.id, b])
);

const LEVEL_NAMES = {
  A1: 'Base',
  A2: 'Rotina',
  B1: 'Autonomia',
  B2: 'Precisão',
};

const normalizeUnitLevels = (units) =>
  units.map((u) => {
    const level = u.cefr || (u.unitNumber <= 4 ? 'A1' : 'A2');
    return {
      ...u,
      cefr: level,
      biome: LEVEL_NAMES[level] || level,
    };
  });

export const TRACKS = [
  {
    id: 'grammar',
    slotNumber: 1,
    shortName: 'Gramática',
    name: 'Gramática Essencial',
    kicker: 'SINTAXE & ESTRUTURA // A1–A2',
    description:
      'Do verb to be aos modal verbs: regras diretas para falantes de português, tabelas comparativas limpas e prática orientada.',
    badge: 'CEFR A1–A2',
    hasCefrBiomes: false,
    sourcesInfo: {
      title: 'Referência Pedagógica (A1–A2)',
      summary:
        'Progressão estrutural alinhada ao Quadro Comum Europeu (CEFR A1–A2) com foco nas dificuldades reais de falantes de português brasileiro.',
      sources: [
        'CEFR Grammar Progression (A1–A2)',
        'Cambridge English Grammar Profile',
      ],
    },
    accent: {
      highlightClass:
        'bg-[#B11226] text-[#F2F2EC] dark:bg-[#EF4960] dark:text-[#0A0A0A] px-1',
    },
    units: normalizeUnitLevels(grammarUnits),
  },
  {
    id: 'words',
    slotNumber: 2,
    shortName: 'Vocabulário',
    name: 'Vocabulário CEFR',
    kicker: 'CORE LEXICON // A1–B2',
    description:
      'Palavras de mais alta frequência organizadas rigorosamente por nível CEFR (A1 a B2), sem repetições entre faixas.',
    badge: 'CEFR A1–B2',
    hasCefrBiomes: true,
    sourcesInfo: {
      title: 'Fontes Linguísticas Oficiais (CEFR)',
      summary:
        'A classificação por níveis A1, A2, B1 e B2 segue o padrão CEFR baseado nas listas oficiais de alta frequência e aquisição lexical:',
      sources: [
        'Oxford 3000™ (A1–B2 — palavras-núcleo de maior frequência)',
        'Oxford 5000™ (expansão B2 de precisão acadêmica e profissional)',
        'Cambridge English Vocabulary Profile (EVP — CEFR A1–B2)',
      ],
    },
    accent: {
      highlightClass:
        'bg-[#B11226] text-[#F2F2EC] dark:bg-[#EF4960] dark:text-[#0A0A0A] px-1',
    },
    units: normalizeUnitLevels(wordsUnits),
  },
  {
    id: 'phrasalVerbs',
    slotNumber: 3,
    shortName: 'Phrasal Verbs',
    name: 'Phrasal Verbs Reais',
    kicker: 'USO IDIOMÁTICO // A1–B2',
    description:
      'Do inglês cotidiano A1 ao ambiente profissional B2: contraste entre sentido literal e real, com regra explícita de separabilidade.',
    badge: 'CEFR A1–B2',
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
      highlightClass:
        'bg-[#B11226] text-[#F2F2EC] dark:bg-[#EF4960] dark:text-[#0A0A0A] px-1',
    },
    units: normalizeUnitLevels(phrasalVerbsUnits),
  },
];

export const TRACKS_MAP = Object.fromEntries(TRACKS.map((t) => [t.id, t]));
