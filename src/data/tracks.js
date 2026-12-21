import { grammarUnits } from './grammar.js';
import { wordsUnits } from './words.js';
import { phrasalVerbsUnits } from './phrasalVerbs.js';

export const TRACKS = [
  {
    id: 'grammar',
    shortName: 'Gramática',
    name: 'Gramática Básica (A1–A2)',
    tagline: 'Domine a estrutura do inglês sem decoreba',
    description:
      'Do verb to be aos modal verbs: explicações diretas para brasileiros, tabelas visuais e prática imediata.',
    badge: 'A1–A2',
    icon: 'BookOpen',
    accent: {
      bg: 'bg-[#58CC02]',
      bgHover: 'hover:bg-[#4ec000]',
      borderDark: 'border-[#46A302]',
      text: 'text-[#58CC02]',
      softBg: 'bg-[#E9F9DB] dark:bg-[#1E3618]',
      softBorder: 'border-[#B8EC8E] dark:border-[#345B26]',
      ring: 'ring-[#58CC02]/30',
      hex: '#58CC02',
      hexDark: '#46A302',
      gradient: 'from-[#58CC02] to-[#3EA800]',
    },
    units: grammarUnits,
  },
  {
    id: 'words',
    shortName: 'Palavras',
    name: 'Palavras Mais Usadas',
    tagline: 'Core Vocabulary com usos reais e múltiplos sentidos',
    description:
      'Aprenda o vocabulário de alta frequência que aparece em 80% das conversas — incluindo falsos cognatos.',
    badge: 'Core Vocab',
    icon: 'Layers',
    accent: {
      bg: 'bg-[#1CB0F6]',
      bgHover: 'hover:bg-[#14A3E6]',
      borderDark: 'border-[#1899D6]',
      text: 'text-[#1CB0F6]',
      softBg: 'bg-[#E3F5FE] dark:bg-[#132E3E]',
      softBorder: 'border-[#9ADCF9] dark:border-[#1F5370]',
      ring: 'ring-[#1CB0F6]/30',
      hex: '#1CB0F6',
      hexDark: '#1899D6',
      gradient: 'from-[#1CB0F6] to-[#128FD1]',
    },
    units: wordsUnits,
  },
  {
    id: 'phrasalVerbs',
    shortName: 'Phrasal Verbs',
    name: 'Phrasal Verbs Mais Usados',
    tagline: 'Fale como um nativo entendendo o sentido idiomático',
    description:
      'Agrupados pelos verbos-base mais comuns, comparando literal vs. idiomático e regras de separação.',
    badge: 'Essenciais',
    icon: 'Zap',
    accent: {
      bg: 'bg-[#A560E8]',
      bgHover: 'hover:bg-[#974EE0]',
      borderDark: 'border-[#8549BA]',
      text: 'text-[#A560E8]',
      softBg: 'bg-[#F3E8FF] dark:bg-[#2B1D3D]',
      softBorder: 'border-[#D8B4FE] dark:border-[#533478]',
      ring: 'ring-[#A560E8]/30',
      hex: '#A560E8',
      hexDark: '#8549BA',
      gradient: 'from-[#A560E8] to-[#7C3AED]',
    },
    units: phrasalVerbsUnits,
  },
];

export const TRACKS_MAP = Object.fromEntries(TRACKS.map((t) => [t.id, t]));
