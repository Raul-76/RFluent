import React from 'react';
import { RFluentFramedSvg, PixelRFEmblemSvg } from './RFluentLogoArt';

const pxProps = (size = 24, className = '', viewBox = '0 0 16 16') => ({
  width: size,
  height: size,
  viewBox,
  fill: 'none',
  shapeRendering: 'crispEdges',
  className: `pixel-art shrink-0 select-none ${className}`,
  'aria-hidden': true,
});

/* ============================================================================
 * BRAND LOGOS (OFICIAL RFLUENT)
 * ========================================================================== */

/** Insígnia Pixel Art 'RF' (Monograma oficial do RFluent) */
export function PixelRFEmblem({ size = 40, className = '' }) {
  return <PixelRFEmblemSvg size={size} className={className} />;
}

/** Logotipo Oficial RFluent em Pixel Art 16-bit com moldura de madeira, gemas, livro e folha */
export function RFluentLogo({ size = 'md', showTagline = false, className = '' }) {
  const widthBySize = {
    xs: 68,
    sm: 96,
    md: 204,
    lg: 256,
  };
  const logoWidth = widthBySize[size] ?? widthBySize.md;

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <RFluentFramedSvg
        width={logoWidth}
        className="drop-shadow-[0_3px_0_rgba(5,9,24,0.8)]"
      />
      {showTagline && (
        <p className="font-pixelUi text-[10px] text-[#b5c9ff] mt-1.5 tracking-widest uppercase text-center pixel-shadow-sm">
          16-BIT ENGLISH RPG
        </p>
      )}
    </div>
  );
}

/* ============================================================================
 * RPG SPRITES 16-BIT (100% AUTORAIS • HUE SHIFTING + SELECTIVE OUTLINING)
 * ========================================================================== */

/** Gramática — Grimório Esmeralda 16-bit com fecho dourado */
export function PixelSpellbook({ size = 28, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      {/* Outer silhouette contour */}
      <rect x="3" y="1" width="10" height="14" fill="#050918" />
      <rect x="2" y="2" width="12" height="12" fill="#050918" />
      {/* Spine (deep cool emerald) */}
      <rect x="3" y="2" width="2" height="12" fill="#0e401d" />
      <rect x="3" y="2" width="1" height="10" fill="#196b2b" />
      {/* Cover body (hue-shifted emerald ramp) */}
      <rect x="5" y="2" width="8" height="10" fill="#2a9636" />
      <rect x="5" y="2" width="8" height="2" fill="#4dbf42" />
      <rect x="5" y="2" width="3" height="1" fill="#9bf06b" />
      <rect x="5" y="10" width="8" height="2" fill="#196b2b" />
      {/* Gold trim & corner studs */}
      <rect x="5" y="2" width="1" height="10" fill="#eb9f15" />
      <rect x="5" y="2" width="1" height="3" fill="#fff79e" />
      <rect x="12" y="2" width="1" height="1" fill="#ffe04d" />
      <rect x="12" y="11" width="1" height="1" fill="#c97e0e" />
      {/* Arcane golden diamond emblem */}
      <rect x="8" y="4" width="2" height="1" fill="#fff79e" />
      <rect x="7" y="5" width="4" height="2" fill="#ffc421" />
      <rect x="8" y="5" width="1" height="1" fill="#fff79e" />
      <rect x="8" y="7" width="2" height="1" fill="#c97e0e" />
      {/* Bottom parchment pages + gold clasp */}
      <rect x="4" y="12" width="9" height="2" fill="#fff4d4" />
      <rect x="4" y="13" width="9" height="1" fill="#d9be8c" />
      <rect x="3" y="13" width="1" height="1" fill="#0e401d" />
      <rect x="12" y="12" width="1" height="2" fill="#ffc421" />
    </svg>
  );
}

/** Palavras — Pergaminho Dourado 16-bit com selo de cera */
export function PixelScroll({ size = 28, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      {/* Outer contour */}
      <rect x="2" y="1" width="12" height="14" fill="#050918" />
      <rect x="1" y="2" width="14" height="3" fill="#050918" />
      <rect x="1" y="11" width="14" height="3" fill="#050918" />
      {/* Top wooden/gold roller */}
      <rect x="2" y="2" width="12" height="2" fill="#a8551d" />
      <rect x="3" y="2" width="10" height="1" fill="#e08b3c" />
      <rect x="2" y="2" width="1" height="2" fill="#ffc421" />
      <rect x="13" y="2" width="1" height="2" fill="#c97e0e" />
      {/* Parchment sheet (warm cream ramp) */}
      <rect x="3" y="4" width="10" height="8" fill="#f0dbb0" />
      <rect x="3" y="4" width="10" height="1" fill="#d9be8c" />
      <rect x="4" y="5" width="8" height="2" fill="#fff4d4" />
      <rect x="12" y="5" width="1" height="7" fill="#d9be8c" />
      {/* Calligraphy lines */}
      <rect x="5" y="6" width="6" height="1" fill="#823e17" />
      <rect x="5" y="8" width="5" height="1" fill="#823e17" />
      <rect x="5" y="10" width="3" height="1" fill="#a8551d" />
      {/* Ruby wax seal */}
      <rect x="9" y="9" width="3" height="3" fill="#851828" />
      <rect x="9" y="9" width="2" height="2" fill="#c72838" />
      <rect x="9" y="9" width="1" height="1" fill="#ff8585" />
      {/* Bottom roller */}
      <rect x="2" y="12" width="12" height="2" fill="#823e17" />
      <rect x="3" y="12" width="10" height="1" fill="#cc6f29" />
      <rect x="2" y="12" width="1" height="2" fill="#eb9f15" />
      <rect x="13" y="12" width="1" height="2" fill="#c97e0e" />
    </svg>
  );
}

/** Phrasal Verbs — Poção Ametista 16-bit com brilho especular */
export function PixelPotion({ size = 28, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      {/* Cork & neck silhouette */}
      <rect x="5" y="1" width="6" height="5" fill="#050918" />
      <rect x="4" y="5" width="8" height="2" fill="#050918" />
      <rect x="2" y="7" width="12" height="6" fill="#050918" />
      <rect x="3" y="6" width="10" height="8" fill="#050918" />
      <rect x="4" y="14" width="8" height="1" fill="#050918" />
      {/* Cork */}
      <rect x="6" y="2" width="4" height="2" fill="#a8551d" />
      <rect x="6" y="2" width="2" height="1" fill="#e08b3c" />
      {/* Glass rim & neck */}
      <rect x="5" y="4" width="6" height="1" fill="#d8e2f2" />
      <rect x="6" y="5" width="4" height="2" fill="#9fb5e6" />
      <rect x="6" y="5" width="1" height="2" fill="#ffffff" />
      {/* Glass body */}
      <rect x="4" y="7" width="8" height="6" fill="#24397c" />
      <rect x="3" y="8" width="10" height="4" fill="#24397c" />
      {/* Glowing amethyst elixir (hue-shifted ramp) */}
      <rect x="3" y="9" width="10" height="3" fill="#8c3fd1" />
      <rect x="4" y="12" width="8" height="2" fill="#5a228c" />
      <rect x="4" y="9" width="8" height="1" fill="#c176f5" />
      <rect x="4" y="8" width="3" height="1" fill="#d8e2f2" />
      {/* Crisp specular glass highlight + bubble */}
      <rect x="4" y="9" width="2" height="2" fill="#f2d4ff" />
      <rect x="4" y="9" width="1" height="1" fill="#ffffff" />
      <rect x="9" y="11" width="1" height="1" fill="#e3a8ff" />
      {/* Floating golden sparkle */}
      <rect x="13" y="3" width="1" height="3" fill="#ffc421" />
      <rect x="12" y="4" width="3" height="1" fill="#ffc421" />
      <rect x="13" y="4" width="1" height="1" fill="#fff79e" />
    </svg>
  );
}

/** Espada 16-bit de Aço & Ouro (Prática / Desafio) */
export function PixelSword({ size = 22, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      {/* Dark contour */}
      <rect x="11" y="1" width="4" height="4" fill="#050918" />
      <rect x="9" y="3" width="4" height="4" fill="#050918" />
      <rect x="7" y="5" width="4" height="4" fill="#050918" />
      <rect x="5" y="7" width="4" height="4" fill="#050918" />
      <rect x="2" y="7" width="3" height="3" fill="#050918" />
      <rect x="6" y="11" width="3" height="3" fill="#050918" />
      <rect x="1" y="11" width="5" height="4" fill="#050918" />
      {/* Steel blade (cool blue-silver hue shift) */}
      <rect x="12" y="2" width="2" height="2" fill="#ffffff" />
      <rect x="10" y="4" width="2" height="2" fill="#e4eeff" />
      <rect x="11" y="5" width="1" height="1" fill="#7a97e6" />
      <rect x="8" y="6" width="2" height="2" fill="#d8e2f2" />
      <rect x="9" y="7" width="1" height="1" fill="#627fd1" />
      <rect x="6" y="8" width="2" height="2" fill="#b5c9ff" />
      {/* Golden crossguard */}
      <rect x="3" y="8" width="2" height="2" fill="#ffe04d" />
      <rect x="5" y="10" width="2" height="2" fill="#ffc421" />
      <rect x="7" y="12" width="1" height="1" fill="#c97e0e" />
      {/* Leather grip + gold pommel */}
      <rect x="3" y="11" width="2" height="2" fill="#823e17" />
      <rect x="4" y="11" width="1" height="1" fill="#cc6f29" />
      <rect x="2" y="13" width="2" height="1" fill="#ffc421" />
      <rect x="2" y="13" width="1" height="1" fill="#fff79e" />
    </svg>
  );
}

/** Coração Rubi 16-bit (cheio / vazio / infinito dourado) */
export function PixelHeart({ size = 20, variant = 'full', className = '' }) {
  const base =
    variant === 'infinite'
      ? '#ffc421'
      : variant === 'empty'
      ? '#24397c'
      : '#c72838';
  const hi =
    variant === 'infinite'
      ? '#fff79e'
      : variant === 'empty'
      ? '#4764b8'
      : '#ff8585';
  const mid =
    variant === 'infinite'
      ? '#ffe04d'
      : variant === 'empty'
      ? '#324d9c'
      : '#f25252';
  const dark =
    variant === 'infinite'
      ? '#c97e0e'
      : variant === 'empty'
      ? '#141f4d'
      : '#851828';

  return (
    <svg {...pxProps(size, className)}>
      <rect x="2" y="2" width="4" height="2" fill="#050918" />
      <rect x="10" y="2" width="4" height="2" fill="#050918" />
      <rect x="1" y="3" width="14" height="5" fill="#050918" />
      <rect x="2" y="8" width="12" height="3" fill="#050918" />
      <rect x="4" y="11" width="8" height="2" fill="#050918" />
      <rect x="6" y="13" width="4" height="2" fill="#050918" />
      {/* Body */}
      <rect x="3" y="3" width="3" height="2" fill={mid} />
      <rect x="10" y="3" width="3" height="2" fill={base} />
      <rect x="2" y="4" width="12" height="4" fill={base} />
      <rect x="3" y="8" width="10" height="2" fill={base} />
      <rect x="5" y="10" width="6" height="2" fill={base} />
      {/* Hue-shifted light & shadow */}
      <rect x="3" y="4" width="2" height="2" fill={hi} />
      <rect x="5" y="4" width="1" height="1" fill={mid} />
      <rect x="12" y="5" width="2" height="3" fill={dark} />
      <rect x="10" y="8" width="3" height="2" fill={dark} />
      <rect x="8" y="10" width="3" height="2" fill={dark} />
      <rect x="7" y="12" width="2" height="2" fill={dark} />
    </svg>
  );
}

/** Tocha de Ofensiva 16-bit (acesa com chama viva / apagada) */
export function PixelTorch({ size = 20, lit = true, className = '' }) {
  return (
    <svg
      {...pxProps(
        size,
        `${lit ? 'animate-torch-flicker' : ''} ${className}`
      )}
    >
      {lit ? (
        <>
          <rect x="6" y="0" width="4" height="2" fill="#050918" />
          <rect x="4" y="2" width="8" height="6" fill="#050918" />
          <rect x="7" y="1" width="2" height="2" fill="#ff7324" />
          <rect x="5" y="3" width="6" height="4" fill="#eb5715" />
          <rect x="6" y="2" width="4" height="5" fill="#ffc421" />
          <rect x="7" y="4" width="2" height="3" fill="#fff79e" />
          <rect x="7" y="5" width="1" height="1" fill="#ffffff" />
        </>
      ) : (
        <>
          <rect x="5" y="4" width="6" height="4" fill="#050918" />
          <rect x="6" y="5" width="4" height="2" fill="#4764b8" />
        </>
      )}
      {/* Iron bracket + wooden handle */}
      <rect x="5" y="7" width="6" height="2" fill="#050918" />
      <rect x="6" y="7" width="4" height="1" fill="#4764b8" />
      <rect x="6" y="8" width="4" height="7" fill="#050918" />
      <rect x="7" y="8" width="2" height="6" fill="#823e17" />
      <rect x="7" y="8" width="1" height="5" fill="#cc6f29" />
    </svg>
  );
}

/** Estrela de Avaliação 16-bit (1–3 estrelas por unidade) */
export function PixelStar({ size = 18, filled = true, className = '' }) {
  const hi = filled ? '#fff79e' : '#4764b8';
  const main = filled ? '#ffc421' : '#24397c';
  const sh = filled ? '#c97e0e' : '#141f4d';

  return (
    <svg {...pxProps(size, className)}>
      {/* Crisp contour */}
      <rect x="6" y="0" width="4" height="5" fill="#050918" />
      <rect x="0" y="5" width="16" height="4" fill="#050918" />
      <rect x="2" y="9" width="12" height="3" fill="#050918" />
      <rect x="2" y="12" width="5" height="3" fill="#050918" />
      <rect x="9" y="12" width="5" height="3" fill="#050918" />
      {/* Star fill */}
      <rect x="7" y="1" width="2" height="5" fill={main} />
      <rect x="1" y="6" width="14" height="2" fill={main} />
      <rect x="3" y="8" width="10" height="2" fill={main} />
      <rect x="4" y="10" width="8" height="2" fill={sh} />
      <rect x="3" y="12" width="3" height="2" fill={sh} />
      <rect x="10" y="12" width="3" height="2" fill={sh} />
      {/* Top-left specular shine */}
      <rect x="7" y="2" width="1" height="4" fill={hi} />
      <rect x="3" y="6" width="4" height="1" fill={hi} />
    </svg>
  );
}

/** Estrela de XP 16-bit (dourada cintilante) */
export function PixelXpStar({ size = 20, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="6" y="0" width="4" height="16" fill="#050918" />
      <rect x="0" y="6" width="16" height="4" fill="#050918" />
      <rect x="4" y="4" width="8" height="8" fill="#050918" />
      <rect x="7" y="1" width="2" height="14" fill="#ffc421" />
      <rect x="1" y="7" width="14" height="2" fill="#ffc421" />
      <rect x="5" y="5" width="6" height="6" fill="#ffc421" />
      <rect x="6" y="6" width="4" height="4" fill="#ffe04d" />
      <rect x="7" y="2" width="1" height="5" fill="#fff79e" />
      <rect x="2" y="7" width="5" height="1" fill="#fff79e" />
      <rect x="7" y="7" width="2" height="2" fill="#ffffff" />
      <rect x="9" y="9" width="2" height="2" fill="#c97e0e" />
      <rect x="8" y="12" width="1" height="3" fill="#c97e0e" />
      <rect x="12" y="8" width="3" height="1" fill="#c97e0e" />
    </svg>
  );
}

/** Baú 16-bit Autoral (locked / unlocked / opened) com ferragem & brilho */
export function PixelChest({
  size = 44,
  state = 'unlocked',
  accent = '#ffc421',
  className = '',
}) {
  if (state === 'opened') {
    return (
      <svg {...pxProps(size, className)}>
        {/* Open lid silhouette */}
        <rect x="1" y="1" width="14" height="5" fill="#050918" />
        <rect x="2" y="2" width="12" height="3" fill="#823e17" />
        <rect x="2" y="2" width="12" height="1" fill="#ffc421" />
        <rect x="3" y="2" width="4" height="1" fill="#fff79e" />
        {/* Treasure glow */}
        <rect x="2" y="5" width="12" height="3" fill="#050918" />
        <rect x="3" y="5" width="10" height="2" fill="#eb9f15" />
        <rect x="4" y="4" width="2" height="2" fill="#fff79e" />
        <rect x="7" y="4" width="2" height="2" fill="#4cb8f0" />
        <rect x="10" y="5" width="2" height="2" fill="#9bf06b" />
        <rect x="11" y="3" width="1" height="1" fill="#ffffff" />
        {/* Chest body */}
        <rect x="1" y="7" width="14" height="8" fill="#050918" />
        <rect x="2" y="8" width="12" height="6" fill="#823e17" />
        <rect x="2" y="8" width="12" height="1" fill="#ffc421" />
        <rect x="2" y="10" width="12" height="1" fill="#a8551d" />
        <rect x="2" y="13" width="12" height="1" fill="#3d1c0c" />
        <rect x="3" y="8" width="1" height="6" fill="#eb9f15" />
        <rect x="12" y="8" width="1" height="6" fill="#c97e0e" />
        <rect x="7" y="8" width="2" height="3" fill="#ffe04d" />
        <rect x="7" y="10" width="2" height="1" fill="#c97e0e" />
      </svg>
    );
  }

  const isLocked = state === 'locked';
  const woodHi = isLocked ? '#324d9c' : '#cc6f29';
  const woodMid = isLocked ? '#24397c' : '#a8551d';
  const woodDark = isLocked ? '#141f4d' : '#5e2c12';
  const trim = isLocked ? '#4764b8' : accent;

  return (
    <svg {...pxProps(size, className)}>
      <rect x="1" y="3" width="14" height="12" fill="#050918" />
      {/* Lid */}
      <rect x="2" y="4" width="12" height="3" fill={woodMid} />
      <rect x="2" y="4" width="12" height="1" fill={woodHi} />
      <rect x="2" y="7" width="12" height="1" fill="#050918" />
      {/* Base */}
      <rect x="2" y="8" width="12" height="6" fill={woodMid} />
      <rect x="2" y="8" width="12" height="1" fill={woodHi} />
      <rect x="2" y="12" width="12" height="2" fill={woodDark} />
      {/* Reinforced metal bands */}
      <rect x="3" y="4" width="1" height="10" fill={trim} />
      <rect x="12" y="4" width="1" height="10" fill={trim} />
      <rect x="2" y="4" width="12" height="1" fill={trim} opacity="0.65" />
      {/* Central lock plate */}
      <rect x="6" y="6" width="4" height="4" fill="#050918" />
      <rect x="7" y="7" width="2" height="2" fill={isLocked ? '#7a97e6' : '#ffc421'} />
      <rect x="7" y="7" width="1" height="1" fill={isLocked ? '#d8e2f2' : '#fff79e'} />
    </svg>
  );
}

/** Retrato Autoral 20×20 do NPC Guia (Estudioso da Vila RFluent) */
export function PixelGuideNPC({ size = 40, className = '' }) {
  return (
    <svg {...pxProps(size, className, '0 0 20 20')}>
      {/* Framed indigo studio backdrop */}
      <rect x="0" y="0" width="20" height="20" fill="#18275c" />
      <rect x="0" y="0" width="20" height="6" fill="#24397c" />
      {/* Subtle sparkle behind shoulder */}
      <rect x="16" y="3" width="1" height="1" fill="#ffe04d" />
      <rect x="2" y="5" width="1" height="1" fill="#7a97e6" />
      {/* Scholar hood / spiky warm-brown hair silhouette */}
      <rect x="5" y="1" width="10" height="2" fill="#050918" />
      <rect x="4" y="2" width="12" height="5" fill="#050918" />
      <rect x="6" y="2" width="8" height="2" fill="#823e17" />
      <rect x="5" y="3" width="10" height="3" fill="#a8551d" />
      <rect x="6" y="2" width="4" height="1" fill="#cc6f29" />
      <rect x="7" y="3" width="5" height="1" fill="#e08b3c" />
      {/* Face */}
      <rect x="5" y="6" width="10" height="6" fill="#f7c89c" />
      <rect x="5" y="6" width="10" height="1" fill="#e0a675" />
      <rect x="5" y="11" width="10" height="1" fill="#d99664" />
      <rect x="4" y="8" width="1" height="2" fill="#e0a675" />
      <rect x="15" y="8" width="1" height="2" fill="#d99664" />
      {/* Eyes + glasses glint */}
      <rect x="6" y="8" width="2" height="2" fill="#ffffff" />
      <rect x="7" y="8" width="1" height="2" fill="#091138" />
      <rect x="12" y="8" width="2" height="2" fill="#ffffff" />
      <rect x="13" y="8" width="1" height="2" fill="#091138" />
      {/* Warm smile */}
      <rect x="9" y="10" width="2" height="1" fill="#823e17" />
      {/* Emerald scholar cloak + gold clasp + white collar */}
      <rect x="3" y="12" width="14" height="8" fill="#050918" />
      <rect x="4" y="13" width="12" height="7" fill="#2a9636" />
      <rect x="4" y="13" width="3" height="7" fill="#196b2b" />
      <rect x="13" y="13" width="3" height="7" fill="#196b2b" />
      <rect x="7" y="13" width="6" height="2" fill="#fff4d4" />
      <rect x="9" y="14" width="2" height="2" fill="#ffc421" />
      <rect x="9" y="14" width="1" height="1" fill="#fff79e" />
      <rect x="9" y="16" width="2" height="4" fill="#823e17" />
    </svg>
  );
}

/** Ícone de Bioma CEFR 16-bit Autoral (A1 Floresta / A2 Cavernas / B1 Selva / B2 Hallow) */
export function PixelBiomeIcon({ biome = 'A1', size = 20, className = '' }) {
  if (biome === 'A2') {
    // Cavernas — Aglomerado de Cristais Safira
    return (
      <svg {...pxProps(size, className)}>
        <rect x="6" y="1" width="4" height="13" fill="#050918" />
        <rect x="2" y="6" width="4" height="8" fill="#050918" />
        <rect x="10" y="5" width="4" height="9" fill="#050918" />
        <rect x="1" y="12" width="14" height="3" fill="#050918" />
        <rect x="7" y="2" width="2" height="11" fill="#4cb8f0" />
        <rect x="7" y="2" width="1" height="6" fill="#b5ebff" />
        <rect x="3" y="7" width="2" height="6" fill="#1f87cc" />
        <rect x="3" y="7" width="1" height="3" fill="#4cb8f0" />
        <rect x="11" y="6" width="2" height="7" fill="#1f87cc" />
        <rect x="11" y="6" width="1" height="3" fill="#b5ebff" />
        <rect x="2" y="13" width="12" height="1" fill="#324d9c" />
      </svg>
    );
  }
  if (biome === 'B1') {
    // Selva — Folha Tropical & Ruína Lima-Jade
    return (
      <svg {...pxProps(size, className)}>
        <rect x="3" y="1" width="10" height="4" fill="#050918" />
        <rect x="1" y="3" width="14" height="5" fill="#050918" />
        <rect x="5" y="7" width="6" height="8" fill="#050918" />
        <rect x="2" y="12" width="12" height="3" fill="#050918" />
        <rect x="4" y="2" width="8" height="3" fill="#98d438" />
        <rect x="2" y="4" width="12" height="3" fill="#62a322" />
        <rect x="4" y="2" width="4" height="2" fill="#dcf786" />
        <rect x="6" y="7" width="4" height="6" fill="#6b3112" />
        <rect x="7" y="7" width="1" height="6" fill="#a8551d" />
        <rect x="3" y="13" width="10" height="1" fill="#3a6b18" />
      </svg>
    );
  }
  if (biome === 'B2') {
    // Hallow — Estrela Prismática Ametista & Ouro
    return (
      <svg {...pxProps(size, className)}>
        <rect x="6" y="0" width="4" height="16" fill="#050918" />
        <rect x="0" y="6" width="16" height="4" fill="#050918" />
        <rect x="3" y="3" width="10" height="10" fill="#050918" />
        <rect x="7" y="1" width="2" height="14" fill="#c176f5" />
        <rect x="1" y="7" width="14" height="2" fill="#c176f5" />
        <rect x="4" y="4" width="8" height="8" fill="#8c3fd1" />
        <rect x="5" y="5" width="6" height="6" fill="#ffc421" />
        <rect x="6" y="6" width="4" height="4" fill="#fff79e" />
        <rect x="6" y="6" width="2" height="2" fill="#ffffff" />
      </svg>
    );
  }
  // A1 — Floresta (Carvalho Esmeralda 16-bit)
  return (
    <svg {...pxProps(size, className)}>
      <rect x="4" y="1" width="8" height="4" fill="#050918" />
      <rect x="2" y="3" width="12" height="7" fill="#050918" />
      <rect x="5" y="9" width="6" height="6" fill="#050918" />
      <rect x="1" y="12" width="14" height="3" fill="#050918" />
      <rect x="5" y="2" width="6" height="2" fill="#4dbf42" />
      <rect x="3" y="4" width="10" height="5" fill="#2a9636" />
      <rect x="4" y="3" width="4" height="2" fill="#9bf06b" />
      <rect x="3" y="8" width="10" height="1" fill="#196b2b" />
      <rect x="6" y="9" width="4" height="4" fill="#823e17" />
      <rect x="7" y="9" width="1" height="4" fill="#cc6f29" />
      <rect x="2" y="13" width="12" height="1" fill="#4dbf42" />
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

/** Som Silenciado Pixelado */
export function PixelSoundOff({ size = 18, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="2" y="6" width="3" height="4" fill="currentColor" />
      <rect x="5" y="4" width="2" height="8" fill="currentColor" />
      <rect x="7" y="2" width="2" height="12" fill="currentColor" />
      <rect x="11" y="5" width="1" height="1" fill="#f25252" />
      <rect x="12" y="6" width="1" height="1" fill="#f25252" />
      <rect x="13" y="7" width="1" height="2" fill="#f25252" />
      <rect x="14" y="5" width="1" height="1" fill="#f25252" />
      <rect x="11" y="10" width="1" height="1" fill="#f25252" />
      <rect x="12" y="9" width="1" height="1" fill="#f25252" />
      <rect x="14" y="10" width="1" height="1" fill="#f25252" />
    </svg>
  );
}

/** Sol & Lua Pixelados (Dia / Noite) */
export function PixelSun({ size = 18, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="5" y="5" width="6" height="6" fill="#ffc421" />
      <rect x="6" y="6" width="3" height="3" fill="#fff79e" />
      <rect x="7" y="1" width="2" height="3" fill="#ffe04d" />
      <rect x="7" y="12" width="2" height="3" fill="#eb9f15" />
      <rect x="1" y="7" width="3" height="2" fill="#ffe04d" />
      <rect x="12" y="7" width="3" height="2" fill="#eb9f15" />
      <rect x="3" y="3" width="2" height="2" fill="#eb9f15" />
      <rect x="11" y="3" width="2" height="2" fill="#eb9f15" />
      <rect x="3" y="11" width="2" height="2" fill="#c97e0e" />
      <rect x="11" y="11" width="2" height="2" fill="#c97e0e" />
    </svg>
  );
}

export function PixelMoon({ size = 18, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="5" y="2" width="6" height="2" fill="#fff79e" />
      <rect x="3" y="4" width="5" height="8" fill="#ffe04d" />
      <rect x="5" y="12" width="6" height="2" fill="#ffc421" />
      <rect x="8" y="10" width="4" height="2" fill="#eb9f15" />
      <rect x="4" y="5" width="2" height="4" fill="#ffffff" />
      <rect x="11" y="3" width="2" height="2" fill="#ffe04d" />
      <rect x="12" y="6" width="1" height="1" fill="#b5ebff" />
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
      <rect x="6" y="6" width="4" height="4" fill="#091138" />
    </svg>
  );
}

/* ============================================================================
 * UI PIXEL ICONS 16×16 (100% AUTORAIS • SUBSTITUEM ÍCONES VETORIAIS LISOS)
 * ========================================================================== */

export function PixelArrowLeft({ size = 16, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="7" y="3" width="2" height="2" fill="currentColor" />
      <rect x="5" y="5" width="2" height="2" fill="currentColor" />
      <rect x="3" y="7" width="10" height="2" fill="currentColor" />
      <rect x="5" y="9" width="2" height="2" fill="currentColor" />
      <rect x="7" y="11" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelArrowRight({ size = 16, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="7" y="3" width="2" height="2" fill="currentColor" />
      <rect x="9" y="5" width="2" height="2" fill="currentColor" />
      <rect x="3" y="7" width="10" height="2" fill="currentColor" />
      <rect x="9" y="9" width="2" height="2" fill="currentColor" />
      <rect x="7" y="11" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelClose({ size = 16, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="3" y="3" width="2" height="2" fill="currentColor" />
      <rect x="5" y="5" width="2" height="2" fill="currentColor" />
      <rect x="7" y="7" width="2" height="2" fill="currentColor" />
      <rect x="9" y="9" width="2" height="2" fill="currentColor" />
      <rect x="11" y="11" width="2" height="2" fill="currentColor" />
      <rect x="11" y="3" width="2" height="2" fill="currentColor" />
      <rect x="9" y="5" width="2" height="2" fill="currentColor" />
      <rect x="5" y="9" width="2" height="2" fill="currentColor" />
      <rect x="3" y="11" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelPlay({ size = 16, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="4" y="2" width="2" height="12" fill="currentColor" />
      <rect x="6" y="3" width="2" height="10" fill="currentColor" />
      <rect x="8" y="4" width="2" height="8" fill="currentColor" />
      <rect x="10" y="6" width="2" height="4" fill="currentColor" />
      <rect x="12" y="7" width="1" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelLock({ size = 16, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="5" y="2" width="6" height="2" fill="currentColor" />
      <rect x="4" y="4" width="2" height="3" fill="currentColor" />
      <rect x="10" y="4" width="2" height="3" fill="currentColor" />
      <rect x="3" y="7" width="10" height="7" fill="currentColor" />
      <rect x="7" y="9" width="2" height="3" fill="#091138" />
    </svg>
  );
}

export function PixelUnlock({ size = 16, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="5" y="2" width="6" height="2" fill="currentColor" />
      <rect x="4" y="4" width="2" height="3" fill="currentColor" />
      <rect x="10" y="4" width="2" height="1" fill="currentColor" />
      <rect x="3" y="7" width="10" height="7" fill="currentColor" />
      <rect x="7" y="9" width="2" height="3" fill="#091138" />
    </svg>
  );
}

export function PixelCheck({ size = 16, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="12" y="3" width="2" height="2" fill="currentColor" />
      <rect x="10" y="5" width="2" height="2" fill="currentColor" />
      <rect x="8" y="7" width="2" height="2" fill="currentColor" />
      <rect x="6" y="9" width="2" height="2" fill="currentColor" />
      <rect x="5" y="10" width="2" height="2" fill="currentColor" />
      <rect x="4" y="9" width="2" height="2" fill="currentColor" />
      <rect x="2" y="7" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelAlert({ size = 18, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="7" y="1" width="2" height="2" fill="#050918" />
      <rect x="5" y="3" width="6" height="3" fill="#050918" />
      <rect x="3" y="6" width="10" height="4" fill="#050918" />
      <rect x="1" y="10" width="14" height="5" fill="#050918" />
      <rect x="7" y="2" width="2" height="2" fill="#ffe04d" />
      <rect x="6" y="4" width="4" height="2" fill="#ffc421" />
      <rect x="4" y="6" width="8" height="4" fill="#ffc421" />
      <rect x="2" y="10" width="12" height="4" fill="#eb9f15" />
      <rect x="7" y="5" width="2" height="5" fill="#050918" />
      <rect x="7" y="11" width="2" height="2" fill="#050918" />
    </svg>
  );
}

export function PixelHelp({ size = 16, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="5" y="2" width="6" height="2" fill="currentColor" />
      <rect x="4" y="4" width="2" height="2" fill="currentColor" />
      <rect x="10" y="4" width="2" height="3" fill="currentColor" />
      <rect x="8" y="7" width="2" height="2" fill="currentColor" />
      <rect x="7" y="9" width="2" height="2" fill="currentColor" />
      <rect x="7" y="12" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelReplay({ size = 16, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="5" y="2" width="6" height="2" fill="currentColor" />
      <rect x="3" y="4" width="2" height="3" fill="currentColor" />
      <rect x="2" y="5" width="5" height="2" fill="currentColor" />
      <rect x="11" y="4" width="2" height="8" fill="currentColor" />
      <rect x="5" y="12" width="6" height="2" fill="currentColor" />
      <rect x="3" y="10" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelSend({ size = 16, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="2" y="3" width="4" height="2" fill="currentColor" />
      <rect x="2" y="5" width="8" height="2" fill="currentColor" />
      <rect x="4" y="7" width="10" height="2" fill="currentColor" />
      <rect x="2" y="9" width="8" height="2" fill="currentColor" />
      <rect x="2" y="11" width="4" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelBulb({ size = 16, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="5" y="2" width="6" height="2" fill="#fff79e" />
      <rect x="4" y="4" width="8" height="4" fill="#ffc421" />
      <rect x="5" y="4" width="2" height="2" fill="#ffffff" />
      <rect x="5" y="8" width="6" height="2" fill="#eb9f15" />
      <rect x="6" y="10" width="4" height="2" fill="#9fb5e6" />
      <rect x="6" y="13" width="4" height="1" fill="#627fd1" />
    </svg>
  );
}

export function PixelTrash({ size = 16, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="6" y="2" width="4" height="1" fill="currentColor" />
      <rect x="3" y="3" width="10" height="2" fill="currentColor" />
      <rect x="4" y="6" width="8" height="8" fill="currentColor" />
      <rect x="6" y="7" width="1" height="5" fill="#091138" />
      <rect x="9" y="7" width="1" height="5" fill="#091138" />
    </svg>
  );
}

export function PixelSplit({ size = 14, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="2" y="7" width="4" height="2" fill="currentColor" />
      <rect x="10" y="7" width="4" height="2" fill="currentColor" />
      <rect x="4" y="5" width="2" height="6" fill="currentColor" />
      <rect x="10" y="5" width="2" height="6" fill="currentColor" />
      <rect x="7" y="3" width="2" height="2" fill="#ffe04d" />
      <rect x="7" y="11" width="2" height="2" fill="#ffe04d" />
    </svg>
  );
}

export function PixelKey({ size = 16, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="2" y="5" width="5" height="6" fill="currentColor" />
      <rect x="4" y="7" width="1" height="2" fill="#091138" />
      <rect x="7" y="7" width="7" height="2" fill="currentColor" />
      <rect x="11" y="9" width="2" height="2" fill="currentColor" />
      <rect x="13" y="9" width="1" height="3" fill="currentColor" />
    </svg>
  );
}

export function PixelEye({ size = 16, closed = false, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="4" y="5" width="8" height="2" fill="currentColor" />
      <rect x="2" y="7" width="12" height="2" fill="currentColor" />
      <rect x="4" y="9" width="8" height="2" fill="currentColor" />
      {!closed ? (
        <rect x="7" y="7" width="2" height="2" fill="#091138" />
      ) : (
        <>
          <rect x="3" y="3" width="2" height="2" fill="#f25252" />
          <rect x="5" y="5" width="2" height="2" fill="#f25252" />
          <rect x="7" y="7" width="2" height="2" fill="#f25252" />
          <rect x="9" y="9" width="2" height="2" fill="#f25252" />
          <rect x="11" y="11" width="2" height="2" fill="#f25252" />
        </>
      )}
    </svg>
  );
}

export function PixelBookOpen({ size = 16, className = '' }) {
  return (
    <svg {...pxProps(size, className)}>
      <rect x="1" y="4" width="14" height="9" fill="#050918" />
      <rect x="2" y="3" width="5" height="8" fill="#fff4d4" />
      <rect x="9" y="3" width="5" height="8" fill="#f0dbb0" />
      <rect x="7" y="4" width="2" height="8" fill="#823e17" />
      <rect x="3" y="5" width="3" height="1" fill="#b89763" />
      <rect x="3" y="7" width="3" height="1" fill="#b89763" />
      <rect x="10" y="5" width="3" height="1" fill="#b89763" />
      <rect x="10" y="7" width="3" height="1" fill="#b89763" />
      <rect x="2" y="11" width="5" height="1" fill="#a8551d" />
      <rect x="9" y="11" width="5" height="1" fill="#a8551d" />
    </svg>
  );
}
