/**
 * RFLUENT // Tactical Textmode Game Progression Engine
 * Pure functions for Player Level (LV), Ranks, Boss Stage detection,
 * Combo XP bonuses, and Achievement Badges.
 */

export const RANK_TITLES = [
  { minLevel: 1, title: 'INITIATE', labelPt: 'Iniciante' },
  { minLevel: 2, title: 'SCOUT', labelPt: 'Explorador' },
  { minLevel: 4, title: 'DECODER', labelPt: 'Decodificador' },
  { minLevel: 6, title: 'OPERATOR', labelPt: 'Operador' },
  { minLevel: 9, title: 'TACTICIAN', labelPt: 'Estrategista' },
  { minLevel: 12, title: 'ARCHITECT', labelPt: 'Arquiteto' },
  { minLevel: 15, title: 'FLUENT MASTER', labelPt: 'Mestre Fluente' },
];

export const BADGE_CATALOG = [
  {
    id: 'first_clear',
    code: '01',
    name: 'FIRST CLEAR',
    description: 'Concluiu o primeiro módulo com sucesso.',
  },
  {
    id: 'combo_3',
    code: '02',
    name: 'COMBO ×3',
    description: 'Atingiu 3 acertos seguidos em uma fase.',
  },
  {
    id: 'combo_5',
    code: '03',
    name: 'STREAK ×5',
    description: 'Atingiu 5 acertos seguidos sem errar.',
  },
  {
    id: 'rank_s',
    code: '04',
    name: 'RANK S',
    description: 'Alcançou precisão ≥ 95% em uma missão.',
  },
  {
    id: 'boss_clear',
    code: '05',
    name: 'BOSS CLEAR',
    description: 'Venceu um Desafio Boss de bloco.',
  },
  {
    id: 'level_3',
    code: '06',
    name: 'LV 03+',
    description: 'Evoluiu o perfil para o Nível 03.',
  },
  {
    id: 'level_5',
    code: '07',
    name: 'LV 05+',
    description: 'Evoluiu o perfil para o Nível 05.',
  },
];

export const BADGE_MAP = Object.fromEntries(
  BADGE_CATALOG.map((b) => [b.id, b])
);

/**
 * XP required to advance FROM `level` TO `level + 1`.
 * Smooth RPG curve: LV1->2 = 100, LV2->3 = 140, LV3->4 = 180, ...
 */
export function getXpForNextLevel(level) {
  return 100 + Math.max(0, level - 1) * 40;
}

export function getTitleForLevel(level) {
  let active = RANK_TITLES[0];
  for (const tier of RANK_TITLES) {
    if (level >= tier.minLevel) {
      active = tier;
    }
  }
  return active;
}

/**
 * Computes full player progression metadata from cumulative XP.
 */
export function getPlayerLevelInfo(totalXp = 0) {
  const safeXp = Math.max(0, Math.floor(Number(totalXp) || 0));
  let level = 1;
  let remaining = safeXp;
  let needed = getXpForNextLevel(level);

  while (remaining >= needed && level < 99) {
    remaining -= needed;
    level += 1;
    needed = getXpForNextLevel(level);
  }

  const pct = Math.min(100, Math.round((remaining / Math.max(1, needed)) * 100));
  const rankTier = getTitleForLevel(level);

  return {
    level,
    levelFormatted: String(level).padStart(2, '0'),
    title: rankTier.title,
    labelPt: rankTier.labelPt,
    totalXp: safeXp,
    currentLevelXp: remaining,
    nextLevelXp: needed,
    xpToNext: Math.max(0, needed - remaining),
    pct,
  };
}

/**
 * Calculates mission grade (S / A / B / C) from accuracy percentage.
 */
export function calculateRank(accuracy) {
  if (accuracy >= 95) return 'S';
  if (accuracy >= 85) return 'A';
  if (accuracy >= 70) return 'B';
  return 'C';
}

export function getBestRank(rankA, rankB) {
  const order = { S: 4, A: 3, B: 2, C: 1 };
  const a = order[rankA] || 0;
  const b = order[rankB] || 0;
  return a >= b ? rankA || rankB || null : rankB;
}

/**
 * Returns true if `unit` is the final Boss Challenge of its block
 * (last unit in a track without CEFR sub-blocks, or last unit of its CEFR level).
 */
export function isBossUnit(track, unit) {
  if (!track || !unit || !Array.isArray(track.units) || track.units.length === 0) {
    return false;
  }
  if (track.hasCefrBiomes) {
    const sameLevel = track.units.filter((u) => u.cefr === unit.cefr);
    return sameLevel.length > 0 && sameLevel[sameLevel.length - 1].id === unit.id;
  }
  return track.units[track.units.length - 1].id === unit.id;
}

/**
 * Calculates bonus XP from highest consecutive hit combo achieved during the mission.
 */
export function calculateComboBonusXp(maxCombo = 0) {
  if (maxCombo >= 6) return 25;
  if (maxCombo >= 4) return 15;
  if (maxCombo >= 2) return 10;
  return 0;
}

/**
 * Evaluates newly unlocked achievement badges after completing a mission.
 */
export function evaluateNewBadges({
  existingBadges = [],
  accuracy = 0,
  rank = 'C',
  maxCombo = 0,
  isBoss = false,
  newLevel = 1,
}) {
  const owned = new Set(existingBadges);
  const unlockedNow = [];

  const grant = (id) => {
    if (!owned.has(id)) {
      owned.add(id);
      unlockedNow.push(id);
    }
  };

  grant('first_clear');
  if (maxCombo >= 3) grant('combo_3');
  if (maxCombo >= 5) grant('combo_5');
  if (rank === 'S' || accuracy >= 95) grant('rank_s');
  if (isBoss) grant('boss_clear');
  if (newLevel >= 3) grant('level_3');
  if (newLevel >= 5) grant('level_5');

  return {
    allBadges: Array.from(owned),
    newlyUnlocked: unlockedNow,
  };
}
