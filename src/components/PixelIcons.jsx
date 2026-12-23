import React from 'react';

const pxProps = (size = 24, className = '') => ({
  width: size,
  height: size,
  viewBox: '0 0 16 16',
  fill: 'none',
  shapeRendering: 'crispEdges',
  className: `pixel-art shrink-0 ${className}`,
  'aria-hidden': true,
});

/** Gramática — Livro de Magias 16-bit */
export function PixelSpellbook({ size = 28, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="2" y="1" width="12" height="14" fill="#0a0f24" />
      <rect x="3" y="2" width="10" height="12" fill="#2e7d32" />
      <rect x="3" y="2" width="2" height="12" fill="#1b5e20" />
      <rect x="5" y="2" width="8" height="1" fill="#66bb6a" />
      <rect x="3" y="12" width="10" height="2" fill="#f5e6c8" />
      <rect x="3" y="13" width="10" height="1" fill="#c9b48d" />
      <rect x="7" y="4" width="4" height="5" fill="#f4c542" />
      <rect x="8" y="5" width="2" height="3" fill="#fff59d" />
      <rect x="5" y="2" width="1" height="10" fill="#f4c542" />
    </svg>
  );
}

/** Palavras — Pergaminho Antigo 16-bit */
export function PixelScroll({ size = 28, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="2" y="2" width="12" height="12" fill="#0a0f24" />
      <rect x="3" y="1" width="10" height="3" fill="#b8860b" />
      <rect x="4" y="2" width="8" height="1" fill="#f4c542" />
      <rect x="3" y="4" width="10" height="8" fill="#f5e6c8" />
      <rect x="4" y="4" width="8" height="1" fill="#fff8e7" />
      <rect x="5" y="6" width="6" height="1" fill="#6b4423" />
      <rect x="5" y="8" width="5" height="1" fill="#6b4423" />
      <rect x="5" y="10" width="4" height="1" fill="#6b4423" />
      <rect x="3" y="12" width="10" height="3" fill="#b8860b" />
      <rect x="4" y="13" width="8" height="1" fill="#f4c542" />
      <rect x="10" y="9" width="2" height="2" fill="#e53935" />
    </svg>
  );
}

/** Phrasal Verbs — Poção Mágica + Brilho 16-bit */
export function PixelPotion({ size = 28, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="6" y="1" width="4" height="2" fill="#8d5524" />
      <rect x="5" y="3" width="6" height="2" fill="#cbd5e1" />
      <rect x="6" y="5" width="4" height="2" fill="#94a3b8" />
      <rect x="3" y="7" width="10" height="7" fill="#0a0f24" />
      <rect x="4" y="7" width="8" height="6" fill="#cbd5e1" />
      <rect x="4" y="9" width="8" height="4" fill="#a855f7" />
      <rect x="5" y="9" width="6" height="1" fill="#e879f9" />
      <rect x="5" y="10" width="2" height="2" fill="#f3e8ff" />
      <rect x="5" y="13" width="6" height="1" fill="#6b21a8" />
      <rect x="12" y="3" width="2" height="2" fill="#f4c542" />
    </svg>
  );
}

/** Espada Pixelada (para ações de prática / desafio) */
export function PixelSword({ size = 22, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="11" y="1" width="3" height="3" fill="#e2e8f0" />
      <rect x="9" y="3" width="3" height="3" fill="#cbd5e1" />
      <rect x="7" y="5" width="3" height="3" fill="#94a3b8" />
      <rect x="5" y="7" width="3" height="3" fill="#cbd5e1" />
      <rect x="10" y="2" width="2" height="2" fill="#ffffff" />
      <rect x="3" y="8" width="2" height="2" fill="#f4c542" />
      <rect x="6" y="11" width="2" height="2" fill="#f4c542" />
      <rect x="4" y="9" width="3" height="3" fill="#b8860b" />
      <rect x="2" y="12" width="3" height="2" fill="#6b4423" />
      <rect x="1" y="13" width="2" height="2" fill="#f4c542" />
    </svg>
  );
}

/** Coração Rubi Terraria (cheio / vazio / infinito dourado) */
export function PixelHeart({ size = 20, variant = 'full', className = '' }) {
  const fill =
    variant === 'infinite'
      ? '#f4c542'
      : variant === 'empty'
      ? '#334155'
      : '#e53935';
  const hi =
    variant === 'infinite'
      ? '#fff59d'
      : variant === 'empty'
      ? '#475569'
      : '#ff8a80';
  const dark =
    variant === 'infinite'
      ? '#b8860b'
      : variant === 'empty'
      ? '#1e293b'
      : '#9b1c1c';

  return (
    <svg {...pxProps(size, className)}>
      <rect x="2" y="2" width="4" height="2" fill="#0a0f24" />
      <rect x="10" y="2" width="4" height="2" fill="#0a0f24" />
      <rect x="1" y="3" width="14" height="5" fill="#0a0f24" />
      <rect x="2" y="8" width="12" height="3" fill="#0a0f24" />
      <rect x="4" y="11" width="8" height="2" fill="#0a0f24" />
      <rect x="6" y="13" width="4" height="2" fill="#0a0f24" />
      <rect x="3" y="3" width="3" height="2" fill={fill} />
      <rect x="10" y="3" width="3" height="2" fill={fill} />
      <rect x="2" y="4" width="12" height="4" fill={fill} />
      <rect x="3" y="8" width="10" height="2" fill={fill} />
      <rect x="5" y="10" width="6" height="2" fill={fill} />
      <rect x="7" y="12" width="2" height="2" fill={dark} />
      <rect x="3" y="4" width="2" height="2" fill={hi} />
      <rect x="11" y="8" width="2" height="2" fill={dark} />
      <rect x="9" y="10" width="2" height="2" fill={dark} />
    </svg>
  );
}

/** Moeda de Ouro (XP) */
export function PixelCoin({ size = 20, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="5" y="1" width="6" height="14" fill="#0a0f24" />
      <rect x="3" y="3" width="10" height="10" fill="#0a0f24" />
      <rect x="5" y="2" width="6" height="12" fill="#f4c542" />
      <rect x="4" y="4" width="8" height="8" fill="#f4c542" />
      <rect x="5" y="3" width="3" height="3" fill="#fff59d" />
      <rect x="7" y="5" width="2" height="6" fill="#b8860b" />
      <rect x="9" y="11" width="2" height="2" fill="#b8860b" />
    </svg>
  );
}

/** Tocha de Ofensiva (Terraria Torch!) */
export function PixelTorch({ size = 20, lit = true, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      {lit ? (
        <>
          <rect x="6" y="1" width="4" height="3" fill="#ff9800" />
          <rect x="5" y="3" width="6" height="4" fill="#ff5722" />
          <rect x="6" y="3" width="4" height="3" fill="#f4c542" />
          <rect x="7" y="4" width="2" height="2" fill="#fffde7" />
        </>
      ) : (
        <rect x="6" y="4" width="4" height="3" fill="#64748b" />
      )}
      <rect x="6" y="7" width="4" height="8" fill="#0a0f24" />
      <rect x="7" y="7" width="2" height="7" fill="#6b4423" />
      <rect x="7" y="7" width="1" height="6" fill="#9c6638" />
    </svg>
  );
}

/** Estrela Pixelada (Avaliação de unidade 1-3 estrelas) */
export function PixelStar({ size = 18, filled = true, className = '' }) {
  const c = filled ? '#f4c542' : '#334155';
  const hi = filled ? '#fff59d' : '#475569';
  const sh = filled ? '#b8860b' : '#1e293b';

  return (
    <svg {...pxProps(size, className)}>
      <rect x="7" y="1" width="2" height="4" fill={c} />
      <rect x="6" y="4" width="4" height="2" fill={c} />
      <rect x="1" y="6" width="14" height="2" fill={c} />
      <rect x="3" y="8" width="10" height="2" fill={c} />
      <rect x="4" y="10" width="8" height="2" fill={sh} />
      <rect x="3" y="12" width="3" height="2" fill={sh} />
      <rect x="10" y="12" width="3" height="2" fill={sh} />
      <rect x="7" y="3" width="2" height="3" fill={hi} />
      <rect x="4" y="6" width="3" height="2" fill={hi} />
    </svg>
  );
}

/** Baú Terraria (locked / unlocked / opened) para nós da trilha */
export function PixelChest({ size = 44, state = 'unlocked', accent = '#f4c542', className = '' }) {
  if (state === 'opened') {
    return (
      <svg {...pxProps(size, className)}>
        {/* Open lid */}
        <rect x="1" y="1" width="14" height="5" fill="#0a0f24" />
        <rect x="2" y="2" width="12" height="3" fill="#b8860b" />
        <rect x="3" y="2" width="10" height="1" fill="#f4c542" />
        {/* Treasure glow inside */}
        <rect x="2" y="5" width="12" height="3" fill="#0a0f24" />
        <rect x="3" y="5" width="10" height="2" fill="#f4c542" />
        <rect x="4" y="4" width="2" height="2" fill="#fff59d" />
        <rect x="7" y="4" width="2" height="2" fill="#38bdf8" />
        <rect x="10" y="5" width="2" height="2" fill="#e879f9" />
        {/* Chest body */}
        <rect x="1" y="7" width="14" height="8" fill="#0a0f24" />
        <rect x="2" y="8" width="12" height="6" fill="#6b4423" />
        <rect x="2" y="8" width="12" height="1" fill="#f4c542" />
        <rect x="2" y="13" width="12" height="1" fill="#472b14" />
        <rect x="7" y="8" width="2" height="3" fill="#f4c542" />
      </svg>
    );
  }

  const isLocked = state === 'locked';
  const body = isLocked ? '#334155' : '#8d5524';
  const bodyDark = isLocked ? '#1e293b' : '#5c3616';
  const trim = isLocked ? '#64748b' : accent;

  return (
    <svg {...pxProps(size, className)}>
      <rect x="1" y="3" width="14" height="12" fill="#0a0f24" />
      {/* Lid */}
      <rect x="2" y="4" width="12" height="4" fill={body} />
      <rect x="2" y="4" width="12" height="1" fill={trim} />
      <rect x="2" y="7" width="12" height="1" fill="#0a0f24" />
      {/* Base */}
      <rect x="2" y="8" width="12" height="6" fill={body} />
      <rect x="2" y="12" width="12" height="2" fill={bodyDark} />
      {/* Vertical iron/gold bands */}
      <rect x="3" y="4" width="1" height="10" fill={trim} />
      <rect x="12" y="4" width="1" height="10" fill={trim} />
      {/* Lock plate */}
      <rect x="6" y="6" width="4" height="4" fill="#0a0f24" />
      <rect x="7" y="7" width="2" height="2" fill={isLocked ? '#94a3b8' : '#f4c542'} />
    </svg>
  );
}

/** Retrato 16-bit do NPC Guia (inspirado no Guide do Terraria!) */
export function PixelGuideNPC({ size = 40, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      {/* Sky/frame background */}
      <rect x="0" y="0" width="16" height="16" fill="#283b7a" />
      {/* Hair (spiky Terraria Guide brown hair) */}
      <rect x="4" y="1" width="8" height="2" fill="#5c3616" />
      <rect x="3" y="2" width="10" height="3" fill="#7c4a21" />
      <rect x="5" y="2" width="4" height="1" fill="#a66832" />
      {/* Face */}
      <rect x="4" y="5" width="8" height="5" fill="#f6c79c" />
      <rect x="4" y="9" width="8" height="1" fill="#dfa574" />
      {/* Eyes */}
      <rect x="5" y="6" width="2" height="2" fill="#ffffff" />
      <rect x="6" y="6" width="1" height="2" fill="#1e293b" />
      <rect x="9" y="6" width="2" height="2" fill="#ffffff" />
      <rect x="10" y="6" width="1" height="2" fill="#1e293b" />
      {/* Smile */}
      <rect x="7" y="9" width="2" height="1" fill="#8d5524" />
      {/* Tunic (Terraria Guide olive-green tunic + white undershirt) */}
      <rect x="3" y="10" width="10" height="6" fill="#3a7d44" />
      <rect x="6" y="10" width="4" height="2" fill="#e2e8f0" />
      <rect x="3" y="11" width="2" height="5" fill="#2a5c32" />
      <rect x="11" y="11" width="2" height="5" fill="#2a5c32" />
      <rect x="7" y="12" width="2" height="4" fill="#6b4423" />
    </svg>
  );
}

/** Ícone de Bioma CEFR (A1 Floresta / A2 Cavernas / B1 Selva / B2 Hallow) */
export function PixelBiomeIcon({ biome = 'A1', size = 20, className = '' }) {
  if (biome === 'A2') {
    // Cavernas — Cristal Azul
    return (
      <svg {...pxProps(size, className)}>
        <rect x="7" y="1" width="2" height="13" fill="#0ea5e9" />
        <rect x="5" y="4" width="6" height="10" fill="#38bdf8" />
        <rect x="3" y="7" width="3" height="7" fill="#0284c7" />
        <rect x="10" y="6" width="3" height="8" fill="#0284c7" />
        <rect x="6" y="4" width="2" height="5" fill="#bae6fd" />
        <rect x="2" y="13" width="12" height="2" fill="#475569" />
      </svg>
    );
  }
  if (biome === 'B1') {
    // Selva — Árvore Tropical / Folha Vibrante
    return (
      <svg {...pxProps(size, className)}>
        <rect x="3" y="2" width="10" height="3" fill="#84cc16" />
        <rect x="1" y="4" width="14" height="3" fill="#22c55e" />
        <rect x="4" y="3" width="4" height="2" fill="#bef264" />
        <rect x="6" y="7" width="4" height="7" fill="#713f12" />
        <rect x="7" y="7" width="1" height="7" fill="#a16207" />
        <rect x="2" y="13" width="12" height="2" fill="#15803d" />
      </svg>
    );
  }
  if (biome === 'B2') {
    // Hallow — Estrela Prismática Rosa/Dourada
    return (
      <svg {...pxProps(size, className)}>
        <rect x="7" y="1" width="2" height="14" fill="#e879f9" />
        <rect x="1" y="7" width="14" height="2" fill="#e879f9" />
        <rect x="4" y="4" width="8" height="8" fill="#c084fc" />
        <rect x="5" y="5" width="6" height="6" fill="#f4c542" />
        <rect x="6" y="6" width="4" height="4" fill="#ffffff" />
      </svg>
    );
  }
  // A1 — Floresta (Árvore clássica do Terraria)
  return (
    <svg {...pxProps(size, className)}>
      <rect x="5" y="1" width="6" height="3" fill="#66bb6a" />
      <rect x="3" y="3" width="10" height="5" fill="#4caf50" />
      <rect x="4" y="3" width="4" height="2" fill="#81c784" />
      <rect x="3" y="7" width="10" height="2" fill="#2e7d32" />
      <rect x="6" y="9" width="4" height="5" fill="#6b4423" />
      <rect x="7" y="9" width="1" height="5" fill="#8d5524" />
      <rect x="2" y="13" width="12" height="2" fill="#4caf50" />
    </svg>
  );
}

/** Alto-falante Pixelado (Áudio en-US) */
export function PixelSpeaker({ size = 18, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="2" y="6" width="3" height="4" fill="currentColor" />
      <rect x="5" y="4" width="2" height="8" fill="currentColor" />
      <rect x="7" y="2" width="2" height="12" fill="currentColor" />
      <rect x="11" y="5" width="1" height="6" fill="currentColor" />
      <rect x="13" y="3" width="1" height="10" fill="currentColor" />
    </svg>
  );
}

/** Sol & Lua Pixelados (Dia / Noite) */
export function PixelSun({ size = 18, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="5" y="5" width="6" height="6" fill="#f4c542" />
      <rect x="6" y="6" width="3" height="3" fill="#fff59d" />
      <rect x="7" y="1" width="2" height="3" fill="#f4c542" />
      <rect x="7" y="12" width="2" height="3" fill="#f4c542" />
      <rect x="1" y="7" width="3" height="2" fill="#f4c542" />
      <rect x="12" y="7" width="3" height="2" fill="#f4c542" />
      <rect x="3" y="3" width="2" height="2" fill="#ff9800" />
      <rect x="11" y="3" width="2" height="2" fill="#ff9800" />
      <rect x="3" y="11" width="2" height="2" fill="#ff9800" />
      <rect x="11" y="11" width="2" height="2" fill="#ff9800" />
    </svg>
  );
}

export function PixelMoon({ size = 18, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="5" y="2" width="6" height="2" fill="#fef08a" />
      <rect x="3" y="4" width="5" height="8" fill="#fef08a" />
      <rect x="5" y="12" width="6" height="2" fill="#fef08a" />
      <rect x="8" y="10" width="4" height="2" fill="#fde047" />
      <rect x="4" y="5" width="2" height="4" fill="#ffffff" />
      <rect x="11" y="3" width="2" height="2" fill="#f4c542" />
    </svg>
  );
}

/** Engrenagem Pixelada (Configurações) */
export function PixelGear({ size = 18, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="6" y="1" width="4" height="3" fill="currentColor" />
      <rect x="6" y="12" width="4" height="3" fill="currentColor" />
      <rect x="1" y="6" width="3" height="4" fill="currentColor" />
      <rect x="12" y="6" width="3" height="4" fill="currentColor" />
      <rect x="3" y="3" width="10" height="10" fill="currentColor" />
      <rect x="6" y="6" width="4" height="4" fill="#1b264f" />
    </svg>
  );
}

/** Estrela de XP 16-bit (dourada com núcleo cintilante estilo Terraria) */
export function PixelXpStar({ size = 20, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="7" y="0" width="2" height="16" fill="#0a0f24" />
      <rect x="0" y="7" width="16" height="2" fill="#0a0f24" />
      <rect x="4" y="4" width="8" height="8" fill="#0a0f24" />
      <rect x="7" y="1" width="2" height="14" fill="#f4c542" />
      <rect x="1" y="7" width="14" height="2" fill="#f4c542" />
      <rect x="5" y="5" width="6" height="6" fill="#f4c542" />
      <rect x="6" y="6" width="4" height="4" fill="#fff59d" />
      <rect x="7" y="2" width="1" height="4" fill="#fff9db" />
      <rect x="2" y="7" width="4" height="1" fill="#fff9db" />
      <rect x="9" y="9" width="2" height="2" fill="#c98a00" />
    </svg>
  );
}

/** Insígnia Pixel Art 'RF' (Monograma oficial do RFluent) */
export function PixelRFEmblem({ size = 40, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="1" y="0" width="14" height="16" fill="#0a0f24" />
      <rect x="0" y="1" width="16" height="14" fill="#0a0f24" />
      <rect x="1" y="1" width="14" height="14" fill="#b8860b" />
      <rect x="1" y="1" width="13" height="1" fill="#f4c542" />
      <rect x="1" y="1" width="1" height="13" fill="#f4c542" />
      <rect x="2" y="2" width="12" height="12" fill="#1b264f" />
      <rect x="2" y="2" width="12" height="5" fill="#283b7a" />
      {/* Shadow */}
      <rect x="4" y="5" width="1" height="8" fill="#0a0f24" />
      <rect x="5" y="5" width="3" height="1" fill="#0a0f24" />
      <rect x="8" y="6" width="1" height="2" fill="#0a0f24" />
      <rect x="5" y="8" width="3" height="1" fill="#0a0f24" />
      <rect x="6" y="9" width="1" height="1" fill="#0a0f24" />
      <rect x="7" y="10" width="1" height="1" fill="#0a0f24" />
      <rect x="8" y="11" width="1" height="2" fill="#0a0f24" />
      <rect x="10" y="5" width="1" height="8" fill="#0a0f24" />
      <rect x="11" y="5" width="4" height="1" fill="#0a0f24" />
      <rect x="11" y="8" width="3" height="1" fill="#0a0f24" />
      {/* R */}
      <rect x="3" y="4" width="1" height="8" fill="#f4c542" />
      <rect x="4" y="4" width="3" height="1" fill="#fff59d" />
      <rect x="3" y="4" width="1" height="2" fill="#fff59d" />
      <rect x="7" y="5" width="1" height="2" fill="#f4c542" />
      <rect x="4" y="7" width="3" height="1" fill="#f4c542" />
      <rect x="5" y="8" width="1" height="1" fill="#f4c542" />
      <rect x="6" y="9" width="1" height="1" fill="#f4c542" />
      <rect x="7" y="10" width="1" height="2" fill="#d99400" />
      <rect x="3" y="10" width="1" height="2" fill="#d99400" />
      {/* F */}
      <rect x="9" y="4" width="1" height="8" fill="#f4c542" />
      <rect x="9" y="4" width="5" height="1" fill="#fff59d" />
      <rect x="10" y="7" width="3" height="1" fill="#f4c542" />
      <rect x="9" y="10" width="1" height="2" fill="#d99400" />
      {/* Emerald Gem Sparkle */}
      <rect x="12" y="10" width="2" height="2" fill="#4caf50" />
      <rect x="12" y="10" width="1" height="1" fill="#a7f3d0" />
    </svg>
  );
}

/** Logotipo / Wordmark Oficial RFluent com forte destaque visual no 'RF' */
export function RFluentLogo({ size = 'md', showTagline = false, className = '' }) {
  const emblemSize = size === 'sm' ? 32 : size === 'lg' ? 50 : 42;
  const rfTextSize =
    size === 'sm'
      ? 'text-[15px]'
      : size === 'lg'
      ? 'text-[22px]'
      : 'text-[18px]';
  const luentTextSize =
    size === 'sm'
      ? 'text-[11px]'
      : size === 'lg'
      ? 'text-[16px]'
      : 'text-[13px]';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <PixelRFEmblem size={emblemSize} />
      <div className="leading-none">
        <div className="flex items-baseline">
          <span
            className={`font-pixel ${rfTextSize} tracking-tight text-[#f4c542]`}
            style={{
              textShadow:
                '2px 0 0 #0a0f24, -2px 0 0 #0a0f24, 0 2px 0 #0a0f24, 0 -2px 0 #0a0f24, 3px 3px 0 #0a0f24, 0 0 10px rgba(244,197,66,0.45)',
            }}
          >
            RF
          </span>
          <span
            className={`font-pixel ${luentTextSize} text-[#f8fafc] tracking-tight ml-[1px]`}
            style={{
              textShadow: '2px 2px 0 #0a0f24, -1px -1px 0 #0a0f24',
            }}
          >
            luent
          </span>
          <span className="inline-block w-1.5 h-1.5 bg-[#4caf50] border border-[#0a0f24] ml-1 mb-0.5" />
        </div>
        {showTagline && (
          <p className="font-pixelUi text-[9px] text-[#93c5fd] mt-1.5 tracking-widest uppercase">
            16-BIT ENGLISH RPG
          </p>
        )}
      </div>
    </div>
  );
}
