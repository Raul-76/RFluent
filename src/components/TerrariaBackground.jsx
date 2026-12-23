import React from 'react';

const NIGHT_STARS = [
  { x: 5, y: 8, kind: 'cross', delay: '0s' },
  { x: 14, y: 19, kind: 'dot', delay: '0.7s' },
  { x: 22, y: 7, kind: 'cross', delay: '1.4s' },
  { x: 33, y: 16, kind: 'dot', delay: '0.4s' },
  { x: 44, y: 9, kind: 'cross', delay: '1.9s' },
  { x: 55, y: 21, kind: 'dot', delay: '0.2s' },
  { x: 65, y: 8, kind: 'cross', delay: '1.1s' },
  { x: 74, y: 18, kind: 'dot', delay: '0.6s' },
  { x: 84, y: 11, kind: 'cross', delay: '1.6s' },
  { x: 92, y: 23, kind: 'dot', delay: '0.9s' },
  { x: 10, y: 31, kind: 'dot', delay: '1.3s' },
  { x: 49, y: 29, kind: 'dot', delay: '0.5s' },
  { x: 70, y: 32, kind: 'dot', delay: '1.7s' },
  { x: 28, y: 36, kind: 'dot', delay: '1.0s' },
  { x: 88, y: 34, kind: 'cross', delay: '0.8s' },
];

const FIREFLIES = [
  { x: 12, y: 72, delay: '0.2s' },
  { x: 28, y: 78, delay: '1.4s' },
  { x: 52, y: 75, delay: '0.7s' },
  { x: 74, y: 70, delay: '1.1s' },
  { x: 89, y: 77, delay: '1.8s' },
];

/**
 * Cenário Parallax 2D 100% Autoral & Pixel-Perfect ("Reinos do RFluent")
 * Usa padrões SVG em escala inteira (4px por pixel virtual) repetidos horizontalmente
 * para garantir pixels 100% quadrados sem qualquer distorção em qualquer tela.
 */
export default function TerrariaBackground({ theme = 'light', biome = 'A1' }) {
  const isNight = theme === 'dark';

  const palettes = {
    A1: {
      skyBands: isNight
        ? ['#050918', '#091138', '#101d52', '#182b6e', '#233b87']
        : ['#2468b5', '#3d8ad6', '#67b1ec', '#9ad4f7', '#ccebfa'],
      mtnLit: isNight ? '#1b2c63' : '#588ec2',
      mtnShade: isNight ? '#111d47' : '#3e6f9e',
      mtnCap: isNight ? '#365099' : '#c8e3f7',
      hillFar: isNight ? '#13284a' : '#3a8263',
      hillNear: isNight ? '#112e3d' : '#2a7548',
      treeDark: isNight ? '#0e3620' : '#165e26',
      treeMid: isNight ? '#17522e' : '#2a9636',
      treeHi: isNight ? '#287a40' : '#57cc4b',
      trunk: isNight ? '#3d1c0c' : '#6b3112',
      trunkHi: isNight ? '#5e2c12' : '#a8551d',
      turfTop: isNight ? '#256b38' : '#57cc4b',
      turfMid: isNight ? '#164a25' : '#2a9636',
      turfShade: isNight ? '#0e3319' : '#165e26',
      dirt: isNight ? '#3d1d0d' : '#733716',
      dirtDark: isNight ? '#291207' : '#4f220b',
      dirtHi: isNight ? '#542912' : '#9c4f21',
      stone: isNight ? '#19223b' : '#3d4c6e',
      stoneDark: isNight ? '#0f1526' : '#29344f',
      ore: '#ffc421',
      flowerA: '#ffe04d',
      flowerB: '#ff7582',
      windowGlow: isNight ? '#ffc421' : '#fff79e',
    },
    A2: {
      skyBands: isNight
        ? ['#050918', '#091433', '#10234f', '#173369', '#214480']
        : ['#1d4a7d', '#316ea6', '#5697cc', '#83bee6', '#b5dcf5'],
      mtnLit: isNight ? '#1c2b4f' : '#4d779e',
      mtnShade: isNight ? '#111b36' : '#33577a',
      mtnCap: isNight ? '#3c5a8f' : '#b8d7f0',
      hillFar: isNight ? '#172545' : '#385c82',
      hillNear: isNight ? '#131f3b' : '#29486b',
      treeDark: isNight ? '#0b335c' : '#125894',
      treeMid: isNight ? '#125894' : '#1f87cc',
      treeHi: isNight ? '#4cb8f0' : '#b5ebff',
      trunk: isNight ? '#25314f' : '#405073',
      trunkHi: isNight ? '#3b4e7a' : '#657cb0',
      turfTop: isNight ? '#1f87cc' : '#4cb8f0',
      turfMid: isNight ? '#125894' : '#1f87cc',
      turfShade: isNight ? '#0b335c' : '#125894',
      dirt: isNight ? '#1e2945' : '#394a6e',
      dirtDark: isNight ? '#121a2e' : '#26324d',
      dirtHi: isNight ? '#2c3c63' : '#506591',
      stone: isNight ? '#12182b' : '#2a3652',
      stoneDark: isNight ? '#0a0e1c' : '#1a2338',
      ore: '#4cb8f0',
      flowerA: '#b5ebff',
      flowerB: '#4cb8f0',
      windowGlow: '#b5ebff',
    },
    B1: {
      skyBands: isNight
        ? ['#05101a', '#0a1e30', '#113245', '#194754', '#225e66']
        : ['#1b637d', '#328c9c', '#63bdb5', '#95dbcb', '#c7f0df'],
      mtnLit: isNight ? '#193b42' : '#418c7d',
      mtnShade: isNight ? '#0f262e' : '#2b6b61',
      mtnCap: isNight ? '#2d615c' : '#9ee0cd',
      hillFar: isNight ? '#14332b' : '#2d7552',
      hillNear: isNight ? '#112e1f' : '#226137',
      treeDark: isNight ? '#1c3b0d' : '#326114',
      treeMid: isNight ? '#356315' : '#5ea31f',
      treeHi: isNight ? '#5fa31f' : '#a1de3c',
      trunk: isNight ? '#3d1c0c' : '#632e12',
      trunkHi: isNight ? '#632e12' : '#9c4e21',
      turfTop: isNight ? '#4f8c19' : '#98d438',
      turfMid: isNight ? '#326114' : '#62a322',
      turfShade: isNight ? '#1c3b0d' : '#3a6b18',
      dirt: isNight ? '#38200d' : '#633414',
      dirtDark: isNight ? '#241307' : '#42200a',
      dirtHi: isNight ? '#523015' : '#8a4a1e',
      stone: isNight ? '#1a2b24' : '#3d5449',
      stoneDark: isNight ? '#0f1c17' : '#273830',
      ore: '#dcf786',
      flowerA: '#ffc421',
      flowerB: '#f272b6',
      windowGlow: '#dcf786',
    },
    B2: {
      skyBands: isNight
        ? ['#0b0721', '#180f42', '#291866', '#3c2487', '#5332a8']
        : ['#4651b0', '#6d69cf', '#9c8be3', '#c6b5f5', '#e5d9ff'],
      mtnLit: isNight ? '#37206e' : '#7b68bd',
      mtnShade: isNight ? '#22134a' : '#5c4b99',
      mtnCap: isNight ? '#6544ab' : '#e0d4ff',
      hillFar: isNight ? '#2c1859' : '#7d5db8',
      hillNear: isNight ? '#24134a' : '#6648a3',
      treeDark: isNight ? '#4a1b78' : '#7832bd',
      treeMid: isNight ? '#7c33c2' : '#b264eb',
      treeHi: isNight ? '#be73f5' : '#f2d4ff',
      trunk: isNight ? '#2f124d' : '#572885',
      trunkHi: isNight ? '#4d207a' : '#8546bd',
      turfTop: isNight ? '#9a4ae0' : '#c980fa',
      turfMid: isNight ? '#6d2bb0' : '#9a4ae0',
      turfShade: isNight ? '#461878' : '#6d2bb0',
      dirt: isNight ? '#2e1b47' : '#5b3c7d',
      dirtDark: isNight ? '#1c0f2e' : '#3e2759',
      dirtHi: isNight ? '#442969' : '#7a52a3',
      stone: isNight ? '#191133' : '#453169',
      stoneDark: isNight ? '#0f0a21' : '#2d1e47',
      ore: '#ffc421',
      flowerA: '#fff79e',
      flowerB: '#ff9ee5',
      windowGlow: '#fff79e',
    },
  };

  const p = palettes[biome] || palettes.A1;
  const uid = `${biome}-${isNight ? 'n' : 'd'}`;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      {/* Layer 1: Crisp Stepped 16-Bit Sky Bands + Pixel Checkerboard Dithering */}
      <div className="absolute inset-0 flex flex-col">
        <div className="flex-[22]" style={{ backgroundColor: p.skyBands[0] }} />
        <div
          className="h-2"
          style={{
            backgroundColor: p.skyBands[0],
            backgroundImage: `linear-gradient(45deg, ${p.skyBands[1]} 25%, transparent 25%, transparent 75%, ${p.skyBands[1]} 75%), linear-gradient(45deg, ${p.skyBands[1]} 25%, transparent 25%, transparent 75%, ${p.skyBands[1]} 75%)`,
            backgroundSize: '8px 8px',
            backgroundPosition: '0 0, 4px 4px',
          }}
        />
        <div className="flex-[24]" style={{ backgroundColor: p.skyBands[1] }} />
        <div
          className="h-2"
          style={{
            backgroundColor: p.skyBands[1],
            backgroundImage: `linear-gradient(45deg, ${p.skyBands[2]} 25%, transparent 25%, transparent 75%, ${p.skyBands[2]} 75%), linear-gradient(45deg, ${p.skyBands[2]} 25%, transparent 25%, transparent 75%, ${p.skyBands[2]} 75%)`,
            backgroundSize: '8px 8px',
            backgroundPosition: '0 0, 4px 4px',
          }}
        />
        <div className="flex-[24]" style={{ backgroundColor: p.skyBands[2] }} />
        <div
          className="h-2"
          style={{
            backgroundColor: p.skyBands[2],
            backgroundImage: `linear-gradient(45deg, ${p.skyBands[3]} 25%, transparent 25%, transparent 75%, ${p.skyBands[3]} 75%), linear-gradient(45deg, ${p.skyBands[3]} 25%, transparent 25%, transparent 75%, ${p.skyBands[3]} 75%)`,
            backgroundSize: '8px 8px',
            backgroundPosition: '0 0, 4px 4px',
          }}
        />
        <div className="flex-[20]" style={{ backgroundColor: p.skyBands[3] }} />
        <div className="flex-[18]" style={{ backgroundColor: p.skyBands[4] }} />
      </div>

      {/* Layer 2: Celestial Sky (Sun + Multi-Layer Clouds in Day / Stars + Crescent Moon in Night) */}
      {isNight ? (
        <>
          {NIGHT_STARS.map((st, idx) =>
            st.kind === 'cross' ? (
              <svg
                key={idx}
                width="12"
                height="12"
                viewBox="0 0 3 3"
                shapeRendering="crispEdges"
                className="pixel-art absolute animate-twinkle"
                style={{
                  left: `${st.x}%`,
                  top: `${st.y}%`,
                  animationDelay: st.delay,
                }}
              >
                <rect x="1" y="0" width="1" height="3" fill="#ffe04d" />
                <rect x="0" y="1" width="3" height="1" fill="#ffe04d" />
                <rect x="1" y="1" width="1" height="1" fill="#ffffff" />
              </svg>
            ) : (
              <div
                key={idx}
                className="absolute w-1 h-1 bg-[#e4ecff] animate-twinkle"
                style={{
                  left: `${st.x}%`,
                  top: `${st.y}%`,
                  animationDelay: st.delay,
                }}
              />
            )
          )}

          {FIREFLIES.map((ff, idx) => (
            <div
              key={idx}
              className="absolute w-1.5 h-1.5 bg-[#ffe04d] animate-twinkle"
              style={{
                left: `${ff.x}%`,
                top: `${ff.y}%`,
                animationDelay: ff.delay,
                boxShadow: '0 0 8px #ffc421',
              }}
            />
          ))}

          {/* Crescent Pixel Moon */}
          <svg
            width="64"
            height="64"
            viewBox="0 0 16 16"
            shapeRendering="crispEdges"
            className="pixel-art absolute top-24 right-8 sm:right-16 opacity-95"
          >
            <rect x="5" y="1" width="6" height="2" fill="#fff79e" />
            <rect x="3" y="3" width="5" height="10" fill="#ffe04d" />
            <rect x="5" y="13" width="6" height="2" fill="#ffc421" />
            <rect x="8" y="11" width="4" height="2" fill="#eb9f15" />
            <rect x="4" y="4" width="2" height="6" fill="#ffffff" />
            <rect x="6" y="11" width="2" height="1" fill="#c97e0e" />
          </svg>
        </>
      ) : (
        <>
          {/* Warm Pixel Sun */}
          <svg
            width="72"
            height="72"
            viewBox="0 0 18 18"
            shapeRendering="crispEdges"
            className="pixel-art absolute top-24 right-6 sm:right-16 opacity-95"
          >
            <rect x="5" y="5" width="8" height="8" fill="#ffc421" />
            <rect x="6" y="6" width="6" height="6" fill="#ffe04d" />
            <rect x="7" y="7" width="3" height="3" fill="#fffbe0" />
            <rect x="8" y="1" width="2" height="3" fill="#ffe04d" />
            <rect x="8" y="14" width="2" height="3" fill="#eb9f15" />
            <rect x="1" y="8" width="3" height="2" fill="#ffe04d" />
            <rect x="14" y="8" width="3" height="2" fill="#eb9f15" />
            <rect x="3" y="3" width="2" height="2" fill="#eb9f15" />
            <rect x="13" y="3" width="2" height="2" fill="#eb9f15" />
            <rect x="3" y="13" width="2" height="2" fill="#c97e0e" />
            <rect x="13" y="13" width="2" height="2" fill="#c97e0e" />
          </svg>

          {/* Crisp Square-Pixel Fluffy Clouds */}
          <svg
            width="160"
            height="56"
            viewBox="0 0 40 14"
            shapeRendering="crispEdges"
            className="pixel-art absolute top-28 left-[5%] opacity-90"
          >
            <rect x="10" y="1" width="12" height="3" fill="#ffffff" />
            <rect x="6" y="4" width="24" height="4" fill="#ffffff" />
            <rect x="2" y="7" width="36" height="4" fill="#eef6ff" />
            <rect x="5" y="10" width="30" height="2" fill="#cce3fa" />
            <rect x="9" y="12" width="22" height="1" fill="#a8cef2" />
          </svg>

          <svg
            width="120"
            height="44"
            viewBox="0 0 30 11"
            shapeRendering="crispEdges"
            className="pixel-art absolute top-44 right-[18%] opacity-85 hidden sm:block"
          >
            <rect x="8" y="1" width="10" height="3" fill="#ffffff" />
            <rect x="4" y="4" width="20" height="3" fill="#ffffff" />
            <rect x="1" y="6" width="28" height="3" fill="#eef6ff" />
            <rect x="4" y="9" width="22" height="2" fill="#c2defa" />
          </svg>

          <svg
            width="96"
            height="36"
            viewBox="0 0 24 9"
            shapeRendering="crispEdges"
            className="pixel-art absolute top-52 left-[24%] opacity-75 hidden lg:block"
          >
            <rect x="6" y="1" width="10" height="2" fill="#ffffff" />
            <rect x="2" y="3" width="18" height="3" fill="#f4f9ff" />
            <rect x="4" y="6" width="16" height="2" fill="#cde3fa" />
          </svg>
        </>
      )}

      {/* Layer 3 & 4: Seamlessly Tiled 100% Square-Pixel Mountain, Biome & Ground Parallax */}
      <svg
        width="100%"
        height="272"
        shapeRendering="crispEdges"
        className="pixel-art absolute bottom-0 inset-x-0 w-full h-[272px]"
      >
        <defs>
          {/* Pattern A: Far Faceted Pixel Mountains (tile 384px wide, 4px square virtual pixels) */}
          <pattern
            id={`mtn-${uid}`}
            width="384"
            height="272"
            patternUnits="userSpaceOnUse"
          >
            {/* Left Peak (light on left face, shadow on right face) */}
            <rect x="48" y="28" width="16" height="12" fill={p.mtnCap} />
            <rect x="40" y="40" width="32" height="12" fill={p.mtnCap} />
            <rect x="28" y="52" width="28" height="100" fill={p.mtnLit} />
            <rect x="56" y="52" width="32" height="100" fill={p.mtnShade} />
            <rect x="12" y="72" width="24" height="80" fill={p.mtnLit} />
            <rect x="88" y="68" width="28" height="84" fill={p.mtnShade} />
            <rect x="0" y="96" width="16" height="56" fill={p.mtnLit} />
            <rect x="116" y="92" width="24" height="60" fill={p.mtnShade} />

            {/* Right Tall Alpine Peak */}
            <rect x="236" y="12" width="20" height="12" fill={p.mtnCap} />
            <rect x="224" y="24" width="44" height="16" fill={p.mtnCap} />
            <rect x="208" y="40" width="40" height="112" fill={p.mtnLit} />
            <rect x="248" y="40" width="44" height="112" fill={p.mtnShade} />
            <rect x="184" y="64" width="28" height="88" fill={p.mtnLit} />
            <rect x="292" y="60" width="36" height="92" fill={p.mtnShade} />
            <rect x="156" y="88" width="32" height="64" fill={p.mtnLit} />
            <rect x="328" y="84" width="36" height="68" fill={p.mtnShade} />
            <rect x="136" y="108" width="24" height="44" fill={p.mtnLit} />
            <rect x="364" y="104" width="20" height="48" fill={p.mtnShade} />
          </pattern>

          {/* Pattern B: Midground Rolling Hills + Biome Landmarks (tile 480px wide, 4px square pixels!) */}
          <pattern
            id={`mid-${uid}`}
            width="480"
            height="272"
            patternUnits="userSpaceOnUse"
          >
            {/* Rolling mid hills */}
            <rect x="0" y="132" width="120" height="52" fill={p.hillFar} />
            <rect x="20" y="124" width="80" height="8" fill={p.hillFar} />
            <rect x="120" y="140" width="140" height="44" fill={p.hillFar} />
            <rect x="260" y="120" width="136" height="64" fill={p.hillFar} />
            <rect x="284" y="112" width="88" height="8" fill={p.hillFar} />
            <rect x="396" y="136" width="84" height="48" fill={p.hillFar} />

            {/* Closer hills */}
            <rect x="0" y="152" width="480" height="36" fill={p.hillNear} />
            <rect x="44" y="144" width="96" height="8" fill={p.hillNear} />
            <rect x="200" y="144" width="112" height="8" fill={p.hillNear} />
            <rect x="368" y="144" width="88" height="8" fill={p.hillNear} />

            {/* Tree 1 (Square-pixel layered oak/crystal at x=48) */}
            <rect x="64" y="120" width="12" height="52" fill={p.trunk} />
            <rect x="64" y="120" width="4" height="52" fill={p.trunkHi} />
            <rect x="44" y="96" width="52" height="28" fill={p.treeMid} />
            <rect x="52" y="84" width="36" height="16" fill={p.treeHi} />
            <rect x="44" y="116" width="52" height="8" fill={p.treeDark} />
            <rect x="56" y="88" width="12" height="8" fill={p.treeHi} />

            {/* Tree 2 (Tall layered pine at x=144) */}
            <rect x="156" y="132" width="8" height="40" fill={p.trunk} />
            <rect x="140" y="120" width="40" height="16" fill={p.treeDark} />
            <rect x="144" y="108" width="32" height="16" fill={p.treeMid} />
            <rect x="148" y="96" width="24" height="12" fill={p.treeMid} />
            <rect x="152" y="84" width="16" height="12" fill={p.treeHi} />
            <rect x="156" y="76" width="8" height="8" fill={p.treeHi} />

            {/* Biome-Specific Original Landmark at x=292..368 (perfect square 4px pixels!) */}
            {biome === 'A2' ? (
              /* A2 Cavernas — Arco de Pedra & Cristais Safira */
              <g>
                <rect x="296" y="116" width="64" height="56" fill="#253252" />
                <rect x="308" y="132" width="40" height="40" fill="#10182e" />
                <rect x="292" y="108" width="72" height="12" fill="#3d5282" />
                <rect x="320" y="92" width="16" height="36" fill="#1f87cc" />
                <rect x="324" y="92" width="8" height="24" fill="#b5ebff" />
                <rect x="284" y="136" width="12" height="36" fill="#4cb8f0" />
                <rect x="360" y="128" width="12" height="44" fill="#4cb8f0" />
              </g>
            ) : biome === 'B1' ? (
              /* B1 Selva — Templo Escalonado Antigo */
              <g>
                <rect x="284" y="148" width="88" height="24" fill="#3f5747" />
                <rect x="296" y="128" width="64" height="20" fill="#4f6e59" />
                <rect x="308" y="108" width="40" height="20" fill="#63876e" />
                <rect x="316" y="96" width="24" height="12" fill="#62a322" />
                <rect x="320" y="140" width="16" height="32" fill="#16241d" />
                <rect x="324" y="116" width="8" height="8" fill={p.windowGlow} />
              </g>
            ) : biome === 'B2' ? (
              /* B2 Hallow — Obelisco Astral Prismático */
              <g>
                <rect x="320" y="68" width="20" height="104" fill="#5a228c" />
                <rect x="324" y="60" width="12" height="8" fill="#c176f5" />
                <rect x="328" y="52" width="4" height="8" fill="#fff79e" />
                <rect x="328" y="84" width="4" height="20" fill="#ffc421" />
                <rect x="328" y="112" width="4" height="12" fill="#fff79e" />
                <rect x="300" y="116" width="12" height="56" fill="#8c3fd1" />
                <rect x="348" y="116" width="12" height="56" fill="#8c3fd1" />
              </g>
            ) : (
              /* A1 Floresta — Torre-Biblioteca do Estudioso */
              <g>
                {/* Pointed steel-blue roof */}
                <rect x="324" y="64" width="8" height="12" fill="#ffc421" />
                <rect x="316" y="76" width="24" height="8" fill="#4f6ec7" />
                <rect x="308" y="84" width="40" height="8" fill="#324d9c" />
                <rect x="300" y="92" width="56" height="8" fill="#24397c" />
                <rect x="296" y="100" width="64" height="8" fill="#162354" />
                {/* Timber & Stone Tower */}
                <rect x="304" y="108" width="48" height="64" fill="#733716" />
                <rect x="304" y="108" width="8" height="64" fill="#9c4b18" />
                <rect x="344" y="108" width="8" height="64" fill="#4f220b" />
                <rect x="304" y="136" width="48" height="8" fill="#4f220b" />
                {/* Glowing arched window */}
                <rect x="320" y="116" width="16" height="16" fill="#241006" />
                <rect x="324" y="120" width="8" height="8" fill={p.windowGlow} />
                <rect x="324" y="120" width="4" height="4" fill="#ffffff" />
                {/* Arched oak door */}
                <rect x="320" y="148" width="16" height="24" fill="#3b1c0c" />
                <rect x="332" y="160" width="4" height="4" fill="#ffc421" />
              </g>
            )}

            {/* Tree 3 (Right small oak at x=408) */}
            <rect x="424" y="136" width="8" height="36" fill={p.trunk} />
            <rect x="408" y="116" width="40" height="24" fill={p.treeMid} />
            <rect x="416" y="108" width="24" height="12" fill={p.treeHi} />
            <rect x="408" y="132" width="40" height="8" fill={p.treeDark} />
          </pattern>

          {/* Pattern C: Foreground Turf, Wildflowers, Dirt & Stone Strata (tile 192px wide, 4px square pixels!) */}
          <pattern
            id={`gnd-${uid}`}
            width="192"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            {/* Tiny Pixel Wildflowers / Crystal Sprouts sitting on the turf */}
            <rect x="24" y="4" width="4" height="4" fill={p.turfMid} />
            <rect x="24" y="0" width="4" height="4" fill={p.flowerA} />
            <rect x="92" y="4" width="4" height="4" fill={p.turfMid} />
            <rect x="92" y="0" width="4" height="4" fill={p.flowerB} />
            <rect x="156" y="4" width="4" height="4" fill={p.turfMid} />
            <rect x="156" y="0" width="4" height="4" fill={p.flowerA} />

            {/* Stepped Turf Grass Top */}
            <rect x="0" y="8" width="192" height="8" fill={p.turfTop} />
            <rect x="0" y="16" width="192" height="8" fill={p.turfMid} />
            <rect x="0" y="24" width="192" height="4" fill={p.turfShade} />
            {/* Organic overhanging pixel grass tufts */}
            <rect x="12" y="24" width="12" height="8" fill={p.turfMid} />
            <rect x="64" y="24" width="16" height="8" fill={p.turfMid} />
            <rect x="128" y="24" width="12" height="8" fill={p.turfMid} />
            <rect x="168" y="24" width="16" height="8" fill={p.turfMid} />

            {/* Rich Textured Earth Strata */}
            <rect x="0" y="28" width="192" height="36" fill={p.dirt} />
            <rect x="20" y="36" width="16" height="8" fill={p.dirtDark} />
            <rect x="52" y="48" width="12" height="8" fill={p.dirtHi} />
            <rect x="96" y="36" width="20" height="8" fill={p.dirtDark} />
            <rect x="144" y="44" width="16" height="12" fill={p.dirtDark} />
            <rect x="172" y="36" width="12" height="8" fill={p.dirtHi} />

            {/* Underground Stone & Shimmering Ore Veins */}
            <rect x="0" y="64" width="192" height="36" fill={p.stone} />
            <rect x="0" y="64" width="192" height="4" fill={p.stoneDark} />
            <rect x="16" y="76" width="24" height="12" fill={p.stoneDark} />
            <rect x="84" y="80" width="28" height="12" fill={p.stoneDark} />
            <rect x="148" y="72" width="24" height="12" fill={p.stoneDark} />
            {/* Biome Ore Veins */}
            <rect x="48" y="76" width="12" height="8" fill={p.ore} />
            <rect x="52" y="76" width="4" height="4" fill="#ffffff" opacity="0.65" />
            <rect x="128" y="84" width="12" height="8" fill={p.ore} />
            <rect x="132" y="84" width="4" height="4" fill="#ffffff" opacity="0.65" />
          </pattern>
        </defs>

        {/* Render the 3 seamlessly repeating square-pixel layers */}
        <rect x="0" y="0" width="100%" height="272" fill={`url(#mtn-${uid})`} />
        <rect x="0" y="0" width="100%" height="272" fill={`url(#mid-${uid})`} />
        <g transform="translate(0, 172)">
          <rect x="0" y="0" width="100%" height="100" fill={`url(#gnd-${uid})`} />
        </g>
      </svg>
    </div>
  );
}
