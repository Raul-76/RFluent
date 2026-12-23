import React from 'react';

const STARS = [
  { x: 18, y: 12, kind: 'cross', delay: '0s' },
  { x: 34, y: 20, kind: 'dot', delay: '0.6s' },
  { x: 48, y: 10, kind: 'cross', delay: '1.2s' },
  { x: 60, y: 24, kind: 'dot', delay: '0.4s' },
  { x: 72, y: 14, kind: 'cross', delay: '1.6s' },
  { x: 84, y: 22, kind: 'dot', delay: '0.9s' },
  { x: 91, y: 12, kind: 'cross', delay: '0.3s' },
  { x: 66, y: 36, kind: 'dot', delay: '1.4s' },
  { x: 78, y: 32, kind: 'dot', delay: '0.7s' },
];

const FIREFLIES = [
  { x: 56, y: 66, delay: '0.2s' },
  { x: 69, y: 74, delay: '1.0s' },
  { x: 82, y: 68, delay: '0.6s' },
  { x: 92, y: 76, delay: '1.5s' },
];

/**
 * Visor Parallax 16-Bit Pixel-Perfect embutido no Hero Console Stage.
 * Renderiza o bioma CEFR ativo (A1–B2) em pixels 100% quadrados (4×4px)
 * com leitura impecável sobre o lado esquerdo e paisagem viva à direita.
 */
export default function TerrariaBackground({ theme = 'light', biome = 'A1' }) {
  const isNight = theme === 'dark';

  const palettes = {
    A1: {
      sky: isNight
        ? 'linear-gradient(180deg, #06091A 0%, #0C1438 52%, #182961 100%)'
        : 'linear-gradient(180deg, #0D1B45 0%, #193573 54%, #2B599C 100%)',
      mtnLit: '#2B4B8C',
      mtnShade: '#192E63',
      mtnCap: '#7FA8E6',
      hillFar: '#163B4D',
      hillNear: '#133D34',
      treeDark: '#0D3B22',
      treeMid: '#1D7336',
      treeHi: '#42BD5A',
      trunk: '#5E2C12',
      trunkHi: '#A8551D',
      turfTop: '#3AC256',
      turfMid: '#1C7835',
      dirt: '#4A220E',
      dirtDark: '#2E1307',
      ore: '#FFC421',
      windowGlow: '#FFE04D',
    },
    A2: {
      sky: isNight
        ? 'linear-gradient(180deg, #050918 0%, #0A1836 52%, #122E5C 100%)'
        : 'linear-gradient(180deg, #0A1B3D 0%, #133569 54%, #1E5494 100%)',
      mtnLit: '#264978',
      mtnShade: '#152B4D',
      mtnCap: '#8AD1FA',
      hillFar: '#152D4F',
      hillNear: '#10213D',
      treeDark: '#0B335C',
      treeMid: '#1C84D6',
      treeHi: '#7CCBFF',
      trunk: '#29395C',
      trunkHi: '#4B6396',
      turfTop: '#4CB8F0',
      turfMid: '#1567A8',
      dirt: '#1C2845',
      dirtDark: '#10182B',
      ore: '#7CCBFF',
      windowGlow: '#B5EBFF',
    },
    B1: {
      sky: isNight
        ? 'linear-gradient(180deg, #06101A 0%, #0C2433 52%, #15404F 100%)'
        : 'linear-gradient(180deg, #0B2538 0%, #154557 54%, #246E75 100%)',
      mtnLit: '#225954',
      mtnShade: '#14383B',
      mtnCap: '#9CE3C8',
      hillFar: '#164538',
      hillNear: '#133B27',
      treeDark: '#21420D',
      treeMid: '#4F8A18',
      treeHi: '#9EE03B',
      trunk: '#52250E',
      trunkHi: '#8F461B',
      turfTop: '#8BD42F',
      turfMid: '#487D14',
      dirt: '#3D210E',
      dirtDark: '#241206',
      ore: '#DCF786',
      windowGlow: '#DCF786',
    },
    B2: {
      sky: isNight
        ? 'linear-gradient(180deg, #0B0721 0%, #1B114A 52%, #331D7A 100%)'
        : 'linear-gradient(180deg, #161042 0%, #2D1E6E 54%, #4D2F9E 100%)',
      mtnLit: '#4C2E96',
      mtnShade: '#2E1A66',
      mtnCap: '#DFBFFF',
      hillFar: '#371E70',
      hillNear: '#271454',
      treeDark: '#591EB3',
      treeMid: '#8B3DFF',
      treeHi: '#DFBFFF',
      trunk: '#3B166B',
      trunkHi: '#6B2CC2',
      turfTop: '#B570FF',
      turfMid: '#722BD4',
      dirt: '#2E1A4D',
      dirtDark: '#1A0D30',
      ore: '#FFC421',
      windowGlow: '#FFF79E',
    },
  };

  const p = palettes[biome] || palettes.A1;
  const uid = `console-${biome}-${isNight ? 'n' : 'd'}`;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none"
      style={{ background: p.sky }}
    >
      {/* Twinkling Pixel Stars */}
      {STARS.map((st, idx) =>
        st.kind === 'cross' ? (
          <svg
            key={idx}
            width="10"
            height="10"
            viewBox="0 0 3 3"
            shapeRendering="crispEdges"
            className="pixel-art absolute animate-twinkle"
            style={{
              left: `${st.x}%`,
              top: `${st.y}%`,
              animationDelay: st.delay,
            }}
          >
            <rect x="1" y="0" width="1" height="3" fill="#FFE04D" />
            <rect x="0" y="1" width="3" height="1" fill="#FFE04D" />
            <rect x="1" y="1" width="1" height="1" fill="#FFFFFF" />
          </svg>
        ) : (
          <div
            key={idx}
            className="absolute w-1 h-1 bg-[#DCE8FF] animate-twinkle"
            style={{
              left: `${st.x}%`,
              top: `${st.y}%`,
              animationDelay: st.delay,
            }}
          />
        )
      )}

      {/* Ambient Golden Fireflies */}
      {FIREFLIES.map((ff, idx) => (
        <div
          key={idx}
          className="absolute w-1.5 h-1.5 bg-[#FFC421] animate-twinkle"
          style={{
            left: `${ff.x}%`,
            top: `${ff.y}%`,
            animationDelay: ff.delay,
            boxShadow: '0 0 8px #FFC421',
          }}
        />
      ))}

      {/* Crescent Moon / Twilight Orb on Upper Right */}
      <svg
        width="48"
        height="48"
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        className="pixel-art absolute top-5 right-7 opacity-90 hidden sm:block"
      >
        {isNight ? (
          <>
            <rect x="5" y="1" width="6" height="2" fill="#FFF79E" />
            <rect x="3" y="3" width="5" height="10" fill="#FFE04D" />
            <rect x="5" y="13" width="6" height="2" fill="#FFC421" />
            <rect x="8" y="11" width="4" height="2" fill="#EB9F15" />
            <rect x="4" y="4" width="2" height="6" fill="#FFFFFF" />
          </>
        ) : (
          <>
            <rect x="4" y="4" width="8" height="8" fill="#FFC421" />
            <rect x="5" y="5" width="6" height="6" fill="#FFE04D" />
            <rect x="6" y="6" width="3" height="3" fill="#FFFBE0" />
            <rect x="7" y="1" width="2" height="2" fill="#FFE04D" />
            <rect x="7" y="13" width="2" height="2" fill="#EB9F15" />
            <rect x="1" y="7" width="2" height="2" fill="#FFE04D" />
            <rect x="13" y="7" width="2" height="2" fill="#EB9F15" />
          </>
        )}
      </svg>

      {/* Square-Pixel (4×4px) Horizontally Repeating Biome Landscape */}
      <svg
        width="100%"
        height="176"
        shapeRendering="crispEdges"
        className="pixel-art absolute bottom-0 inset-x-0 w-full h-[176px]"
      >
        <defs>
          <pattern
            id={`mtn-${uid}`}
            width="320"
            height="176"
            patternUnits="userSpaceOnUse"
          >
            {/* Stepped Faceted Peaks */}
            <rect x="44" y="24" width="16" height="8" fill={p.mtnCap} />
            <rect x="36" y="32" width="32" height="12" fill={p.mtnCap} />
            <rect x="24" y="44" width="28" height="92" fill={p.mtnLit} />
            <rect x="52" y="44" width="32" height="92" fill={p.mtnShade} />
            <rect x="8" y="68" width="20" height="68" fill={p.mtnLit} />
            <rect x="84" y="64" width="24" height="72" fill={p.mtnShade} />

            <rect x="200" y="12" width="16" height="8" fill={p.mtnCap} />
            <rect x="188" y="20" width="40" height="12" fill={p.mtnCap} />
            <rect x="172" y="32" width="36" height="104" fill={p.mtnLit} />
            <rect x="208" y="32" width="40" height="104" fill={p.mtnShade} />
            <rect x="148" y="56" width="28" height="80" fill={p.mtnLit} />
            <rect x="248" y="52" width="32" height="84" fill={p.mtnShade} />
            <rect x="124" y="80" width="28" height="56" fill={p.mtnLit} />
            <rect x="280" y="76" width="40" height="60" fill={p.mtnShade} />
          </pattern>

          <pattern
            id={`mid-${uid}`}
            width="420"
            height="176"
            patternUnits="userSpaceOnUse"
          >
            {/* Hills */}
            <rect x="0" y="100" width="140" height="44" fill={p.hillFar} />
            <rect x="24" y="92" width="84" height="8" fill={p.hillFar} />
            <rect x="140" y="108" width="120" height="36" fill={p.hillFar} />
            <rect x="260" y="92" width="160" height="52" fill={p.hillFar} />
            <rect x="288" y="84" width="92" height="8" fill={p.hillFar} />

            <rect x="0" y="116" width="420" height="28" fill={p.hillNear} />

            {/* Left Tree */}
            <rect x="52" y="92" width="8" height="40" fill={p.trunk} />
            <rect x="52" y="92" width="4" height="40" fill={p.trunkHi} />
            <rect x="36" y="72" width="40" height="24" fill={p.treeMid} />
            <rect x="44" y="64" width="24" height="12" fill={p.treeHi} />
            <rect x="36" y="88" width="40" height="8" fill={p.treeDark} />

            {/* Mid Pine */}
            <rect x="148" y="100" width="8" height="32" fill={p.trunk} />
            <rect x="136" y="88" width="32" height="12" fill={p.treeDark} />
            <rect x="140" y="76" width="24" height="12" fill={p.treeMid} />
            <rect x="144" y="64" width="16" height="12" fill={p.treeHi} />
            <rect x="148" y="56" width="8" height="8" fill={p.treeHi} />

            {/* Biome Landmark */}
            {biome === 'A2' ? (
              <g>
                <rect x="272" y="84" width="56" height="48" fill="#1F2E4F" />
                <rect x="284" y="96" width="32" height="36" fill="#0B1329" />
                <rect x="292" y="64" width="16" height="32" fill="#1C84D6" />
                <rect x="296" y="64" width="8" height="20" fill="#B5EBFF" />
                <rect x="260" y="100" width="12" height="32" fill="#4CB8F0" />
                <rect x="328" y="96" width="12" height="36" fill="#4CB8F0" />
              </g>
            ) : biome === 'B1' ? (
              <g>
                <rect x="260" y="112" width="80" height="20" fill="#324A3C" />
                <rect x="272" y="96" width="56" height="16" fill="#42634F" />
                <rect x="284" y="80" width="32" height="16" fill="#568066" />
                <rect x="292" y="72" width="16" height="8" fill="#65A30D" />
                <rect x="292" y="104" width="16" height="28" fill="#111F18" />
                <rect x="296" y="84" width="8" height="8" fill={p.windowGlow} />
              </g>
            ) : biome === 'B2' ? (
              <g>
                <rect x="292" y="48" width="16" height="84" fill="#591EB3" />
                <rect x="296" y="40" width="8" height="8" fill="#DFBFFF" />
                <rect x="296" y="60" width="8" height="16" fill="#FFC421" />
                <rect x="296" y="84" width="8" height="12" fill="#FFF79E" />
                <rect x="272" y="88" width="12" height="44" fill="#8B3DFF" />
                <rect x="316" y="88" width="12" height="44" fill="#8B3DFF" />
              </g>
            ) : (
              /* A1 Scholar Watchtower */
              <g>
                <rect x="296" y="44" width="8" height="8" fill="#FFC421" />
                <rect x="288" y="52" width="24" height="8" fill="#4F6EC7" />
                <rect x="280" y="60" width="40" height="8" fill="#324D9C" />
                <rect x="276" y="68" width="48" height="8" fill="#1D2E6B" />
                <rect x="280" y="76" width="40" height="56" fill="#6B3112" />
                <rect x="280" y="76" width="8" height="56" fill="#9C4B18" />
                <rect x="312" y="76" width="8" height="56" fill="#451D09" />
                <rect x="292" y="84" width="16" height="16" fill="#140905" />
                <rect x="296" y="88" width="8" height="8" fill={p.windowGlow} />
                <rect x="296" y="88" width="4" height="4" fill="#FFFFFF" />
                <rect x="292" y="112" width="16" height="20" fill="#2E1307" />
              </g>
            )}
          </pattern>

          <pattern
            id={`gnd-${uid}`}
            width="160"
            height="44"
            patternUnits="userSpaceOnUse"
          >
            <rect x="0" y="0" width="160" height="8" fill={p.turfTop} />
            <rect x="0" y="8" width="160" height="4" fill={p.turfMid} />
            <rect x="16" y="12" width="12" height="4" fill={p.turfMid} />
            <rect x="88" y="12" width="16" height="4" fill={p.turfMid} />
            <rect x="0" y="12" width="160" height="32" fill={p.dirt} />
            <rect x="24" y="20" width="16" height="8" fill={p.dirtDark} />
            <rect x="96" y="24" width="20" height="8" fill={p.dirtDark} />
            <rect x="60" y="28" width="12" height="8" fill={p.ore} />
            <rect x="132" y="24" width="12" height="8" fill={p.ore} />
          </pattern>
        </defs>

        <rect x="0" y="0" width="100%" height="176" fill={`url(#mtn-${uid})`} />
        <rect x="0" y="0" width="100%" height="176" fill={`url(#mid-${uid})`} />
        <g transform="translate(0, 132)">
          <rect x="0" y="0" width="100%" height="44" fill={`url(#gnd-${uid})`} />
        </g>
      </svg>

      {/* Atmospheric Left-to-Right Readability Scrim for Crisp Console Copy */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(95deg, rgba(10, 15, 41, 0.90) 0%, rgba(10, 15, 41, 0.72) 52%, rgba(10, 15, 41, 0.25) 100%)',
        }}
      />
    </div>
  );
}
