import React from 'react';

const NIGHT_STARS = [
  { x: 6, y: 7, kind: 'cross', delay: '0s' },
  { x: 15, y: 18, kind: 'dot', delay: '0.8s' },
  { x: 24, y: 6, kind: 'cross', delay: '1.4s' },
  { x: 35, y: 20, kind: 'dot', delay: '0.4s' },
  { x: 46, y: 9, kind: 'cross', delay: '1.9s' },
  { x: 57, y: 15, kind: 'dot', delay: '0.2s' },
  { x: 67, y: 7, kind: 'cross', delay: '1.1s' },
  { x: 76, y: 22, kind: 'dot', delay: '0.6s' },
  { x: 87, y: 11, kind: 'cross', delay: '1.6s' },
  { x: 93, y: 25, kind: 'dot', delay: '0.9s' },
  { x: 12, y: 30, kind: 'dot', delay: '1.3s' },
  { x: 51, y: 27, kind: 'dot', delay: '0.5s' },
  { x: 72, y: 33, kind: 'dot', delay: '1.7s' },
  { x: 30, y: 35, kind: 'dot', delay: '1.0s' },
];

const FIREFLIES = [
  { x: 18, y: 76, delay: '0.2s' },
  { x: 42, y: 72, delay: '1.1s' },
  { x: 66, y: 78, delay: '0.6s' },
  { x: 85, y: 74, delay: '1.7s' },
];

/**
 * Cenário Parallax 2D 100% Autoral — "Reinos do RFluent"
 * 4 camadas atmosféricas (céu em faixas, montanhas distantes, marcos por bioma A1-B2, solo estratificado)
 * com contraste calibrado para leitura confortável nos modos Dia e Noite.
 */
export default function TerrariaBackground({ theme = 'light', biome = 'A1' }) {
  const isNight = theme === 'dark';

  const palettes = {
    A1: {
      sky: isNight
        ? 'linear-gradient(180deg, #050918 0%, #091138 38%, #111f54 74%, #1a2d6e 100%)'
        : 'linear-gradient(180deg, #1d5799 0%, #377ec7 44%, #6daee3 78%, #9ecff2 100%)',
      hillFar: isNight ? '#13204a' : '#4a7eb0',
      hillMid: isNight ? '#122645' : '#316b5e',
      treeDark: isNight ? '#113824' : '#196b2b',
      treeMid: isNight ? '#195431' : '#2a9636',
      treeHi: isNight ? '#2a7d41' : '#4dbf42',
      trunk: isNight ? '#3d1c0c' : '#6b3112',
      trunkHi: isNight ? '#5e2c12' : '#a8551d',
      grassTop: isNight ? '#1f6132' : '#4dbf42',
      grassTrim: isNight ? '#134222' : '#196b2b',
      dirt: isNight ? '#3d1c0c' : '#6b3112',
      dirtDark: isNight ? '#261006' : '#4a200b',
      stone: isNight ? '#182138' : '#394869',
      ore: '#ffc421',
      windowGlow: isNight ? '#ffc421' : '#fff79e',
    },
    A2: {
      sky: isNight
        ? 'linear-gradient(180deg, #050918 0%, #0a1536 40%, #122452 78%, #193166 100%)'
        : 'linear-gradient(180deg, #1b4375 0%, #2e669e 46%, #5994c7 80%, #86bce6 100%)',
      hillFar: isNight ? '#121d38' : '#3d638a',
      hillMid: isNight ? '#18284a' : '#2d4e73',
      treeDark: isNight ? '#0b335c' : '#125894',
      treeMid: isNight ? '#125894' : '#1f87cc',
      treeHi: isNight ? '#4cb8f0' : '#b5ebff',
      trunk: isNight ? '#212d4a' : '#394869',
      trunkHi: isNight ? '#324d9c' : '#5878d6',
      grassTop: isNight ? '#125894' : '#4cb8f0',
      grassTrim: isNight ? '#0b335c' : '#125894',
      dirt: isNight ? '#1b2640' : '#354463',
      dirtDark: isNight ? '#11182b' : '#232e47',
      stone: isNight ? '#101729' : '#26324d',
      ore: '#4cb8f0',
      windowGlow: '#b5ebff',
    },
    B1: {
      sky: isNight
        ? 'linear-gradient(180deg, #060f1c 0%, #0b1f33 42%, #123347 78%, #194552 100%)'
        : 'linear-gradient(180deg, #1b5c78 0%, #328596 46%, #68b8b3 80%, #9cd9c8 100%)',
      hillFar: isNight ? '#122b33' : '#32756e',
      hillMid: isNight ? '#14362a' : '#266141',
      treeDark: isNight ? '#1f3d0e' : '#3a6b18',
      treeMid: isNight ? '#3a6b18' : '#62a322',
      treeHi: isNight ? '#62a322' : '#98d438',
      trunk: isNight ? '#3d1c0c' : '#5e2c12',
      trunkHi: isNight ? '#6b3112' : '#a8551d',
      grassTop: isNight ? '#3a6b18' : '#98d438',
      grassTrim: isNight ? '#1f3d0e' : '#3a6b18',
      dirt: isNight ? '#38200d' : '#5e3214',
      dirtDark: isNight ? '#241307' : '#3d1c0c',
      stone: isNight ? '#1a2923' : '#3a4f46',
      ore: '#dcf786',
      windowGlow: '#dcf786',
    },
    B2: {
      sky: isNight
        ? 'linear-gradient(180deg, #0c0824 0%, #191045 42%, #2a1966 78%, #3c2282 100%)'
        : 'linear-gradient(180deg, #3f4da8 0%, #6a68c9 46%, #a08de0 80%, #cab8f2 100%)',
      hillFar: isNight ? '#24154d' : '#6859a8',
      hillMid: isNight ? '#311b61' : '#7e59b5',
      treeDark: isNight ? '#5a228c' : '#8c3fd1',
      treeMid: isNight ? '#8c3fd1' : '#c176f5',
      treeHi: isNight ? '#c176f5' : '#f2d4ff',
      trunk: isNight ? '#331252' : '#5a228c',
      trunkHi: isNight ? '#5a228c' : '#8c3fd1',
      grassTop: isNight ? '#8c3fd1' : '#c176f5',
      grassTrim: isNight ? '#5a228c' : '#8c3fd1',
      dirt: isNight ? '#2f1c47' : '#593b78',
      dirtDark: isNight ? '#1d102e' : '#3d2557',
      stone: isNight ? '#1a1233' : '#453166',
      ore: '#ffc421',
      windowGlow: '#fff79e',
    },
  };

  const p = palettes[biome] || palettes.A1;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
      style={{ background: p.sky }}
    >
      {/* Layer 1: Celestial Elements (Night Stars & Crescent Moon / Day Sun & Blocky Clouds) */}
      {isNight ? (
        <>
          {NIGHT_STARS.map((st, idx) =>
            st.kind === 'cross' ? (
              <svg
                key={idx}
                width="10"
                height="10"
                viewBox="0 0 5 5"
                shapeRendering="crispEdges"
                className="pixel-art absolute animate-twinkle"
                style={{
                  left: `${st.x}%`,
                  top: `${st.y}%`,
                  animationDelay: st.delay,
                }}
              >
                <rect x="2" y="0" width="1" height="5" fill="#ffe04d" />
                <rect x="0" y="2" width="5" height="1" fill="#ffe04d" />
                <rect x="2" y="2" width="1" height="1" fill="#ffffff" />
              </svg>
            ) : (
              <div
                key={idx}
                className="absolute w-1 h-1 bg-[#d8e2f2] animate-twinkle"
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
              className="absolute w-1.5 h-1.5 bg-[#ffc421] animate-twinkle"
              style={{
                left: `${ff.x}%`,
                top: `${ff.y}%`,
                animationDelay: ff.delay,
                boxShadow: '0 0 6px #ffc421',
              }}
            />
          ))}

          {/* Ornate Crescent Pixel Moon */}
          <svg
            width="64"
            height="64"
            viewBox="0 0 16 16"
            shapeRendering="crispEdges"
            className="pixel-art absolute top-14 right-8 sm:right-20 opacity-95"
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
            width="68"
            height="68"
            viewBox="0 0 16 16"
            shapeRendering="crispEdges"
            className="pixel-art absolute top-12 right-8 sm:right-20 opacity-90"
          >
            <rect x="4" y="4" width="8" height="8" fill="#ffc421" />
            <rect x="5" y="5" width="6" height="6" fill="#ffe04d" />
            <rect x="6" y="6" width="3" height="3" fill="#fff79e" />
            <rect x="7" y="1" width="2" height="2" fill="#ffe04d" />
            <rect x="7" y="13" width="2" height="2" fill="#eb9f15" />
            <rect x="1" y="7" width="2" height="2" fill="#ffe04d" />
            <rect x="13" y="7" width="2" height="2" fill="#eb9f15" />
            <rect x="2" y="2" width="2" height="2" fill="#eb9f15" />
            <rect x="12" y="2" width="2" height="2" fill="#eb9f15" />
            <rect x="2" y="12" width="2" height="2" fill="#c97e0e" />
            <rect x="12" y="12" width="2" height="2" fill="#c97e0e" />
          </svg>

          {/* Soft Low-Contrast Stepped Pixel Clouds */}
          <svg
            width="136"
            height="46"
            viewBox="0 0 36 12"
            shapeRendering="crispEdges"
            className="pixel-art absolute top-16 left-[10%] opacity-75"
          >
            <rect x="7" y="1" width="14" height="3" fill="#f4f9ff" />
            <rect x="3" y="4" width="26" height="4" fill="#e6f2ff" />
            <rect x="0" y="7" width="34" height="3" fill="#cde4fa" />
            <rect x="4" y="9" width="26" height="2" fill="#a9cef0" />
          </svg>

          <svg
            width="102"
            height="36"
            viewBox="0 0 27 10"
            shapeRendering="crispEdges"
            className="pixel-art absolute top-32 right-[22%] opacity-65 hidden sm:block"
          >
            <rect x="5" y="1" width="12" height="3" fill="#f4f9ff" />
            <rect x="2" y="4" width="21" height="3" fill="#e6f2ff" />
            <rect x="0" y="6" width="25" height="3" fill="#c3dff7" />
          </svg>
        </>
      )}

      {/* Floating Arcane Sky Isle (subtle landmark on md+) */}
      <svg
        width="124"
        height="72"
        viewBox="0 0 31 18"
        shapeRendering="crispEdges"
        className={`pixel-art absolute top-28 left-[20%] hidden md:block ${
          isNight ? 'opacity-40' : 'opacity-75'
        }`}
      >
        <rect x="14" y="2" width="4" height="2" fill={p.treeHi} />
        <rect x="13" y="4" width="6" height="2" fill={p.treeMid} />
        <rect x="15" y="6" width="2" height="3" fill={p.trunk} />
        {/* Tiny lantern hanging by tree */}
        <rect x="19" y="7" width="1" height="2" fill="#ffc421" />
        <rect x="6" y="9" width="19" height="2" fill={p.grassTop} />
        <rect x="8" y="11" width="15" height="2" fill={p.dirt} />
        <rect x="4" y="12" width="23" height="2" fill={isNight ? '#24397c' : '#e6f2ff'} />
        <rect x="7" y="14" width="17" height="2" fill={isNight ? '#18275c' : '#cde4fa'} />
        <rect x="11" y="16" width="9" height="1" fill={isNight ? '#101b4d' : '#a9cef0'} />
      </svg>

      {/* Layers 2, 3 & 4: Atmospheric Far Peaks + Biome Landmarks + Ground Strata */}
      <svg
        viewBox="0 0 360 108"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        className="pixel-art absolute bottom-0 inset-x-0 w-full h-48 sm:h-64"
      >
        {/* Layer 2: Distant Atmospheric Mountain Range */}
        <polygon
          points="0,108 0,62 20,62 20,50 42,50 42,34 72,34 72,48 98,48 98,58 130,58 130,40 162,40 162,24 196,24 196,42 230,42 230,56 264,56 264,36 300,36 300,48 332,48 332,58 360,58 360,108"
          fill={p.hillFar}
          opacity="0.82"
        />

        {/* Layer 3: Midground Biome Hills */}
        <polygon
          points="0,108 0,74 38,74 38,66 86,66 86,74 140,74 140,64 202,64 202,72 264,72 264,62 322,62 322,72 360,72 360,108"
          fill={p.hillMid}
          opacity="0.94"
        />

        {/* Biome-Specific Original Landmark on Right Ridge */}
        {biome === 'A2' ? (
          /* A2 Cavernas — Arco de Pedra & Cristais Luminosos */
          <g>
            <rect x="276" y="48" width="22" height="16" fill="#232e47" />
            <rect x="280" y="52" width="14" height="12" fill="#101729" />
            <rect x="274" y="45" width="26" height="3" fill="#394869" />
            <rect x="285" y="42" width="4" height="12" fill="#1f87cc" />
            <rect x="286" y="42" width="2" height="8" fill="#b5ebff" />
            <rect x="271" y="54" width="3" height="10" fill="#4cb8f0" />
            <rect x="300" y="52" width="3" height="12" fill="#4cb8f0" />
          </g>
        ) : biome === 'B1' ? (
          /* B1 Selva — Templo Escalonado Antigo */
          <g>
            <rect x="272" y="58" width="30" height="6" fill="#44594a" />
            <rect x="276" y="52" width="22" height="6" fill="#546e5b" />
            <rect x="280" y="46" width="14" height="6" fill="#62806a" />
            <rect x="284" y="42" width="6" height="4" fill="#62a322" />
            <rect x="285" y="54" width="4" height="10" fill="#1a2923" />
            <rect x="286" y="48" width="2" height="2" fill={p.windowGlow} />
          </g>
        ) : biome === 'B2' ? (
          /* B2 Hallow — Obelisco Astral Prismático */
          <g>
            <rect x="284" y="34" width="6" height="30" fill="#5a228c" />
            <rect x="285" y="32" width="4" height="2" fill="#c176f5" />
            <rect x="286" y="38" width="2" height="6" fill="#ffc421" />
            <rect x="286" y="47" width="2" height="4" fill="#fff79e" />
            <rect x="278" y="46" width="3" height="18" fill="#8c3fd1" />
            <rect x="293" y="46" width="3" height="18" fill="#8c3fd1" />
            <rect x="286" y="28" width="2" height="2" fill="#fff79e" />
          </g>
        ) : (
          /* A1 Floresta — Torre-Biblioteca do Estudioso (100% Autoral RFluent) */
          <g>
            {/* Pointed blue-steel scholar roof */}
            <rect x="284" y="37" width="6" height="2" fill="#4764b8" />
            <rect x="282" y="39" width="10" height="2" fill="#324d9c" />
            <rect x="280" y="41" width="14" height="2" fill="#24397c" />
            <rect x="278" y="43" width="18" height="2" fill="#18275c" />
            {/* Gold spire tip */}
            <rect x="286" y="34" width="2" height="3" fill="#ffc421" />
            {/* Stone & oak timber tower body */}
            <rect x="280" y="45" width="14" height="19" fill="#5e2c12" />
            <rect x="280" y="45" width="2" height="19" fill="#823e17" />
            <rect x="292" y="45" width="2" height="19" fill="#3d1c0c" />
            <rect x="280" y="52" width="14" height="2" fill="#823e17" />
            {/* Glowing arched library window */}
            <rect x="285" y="47" width="4" height="4" fill={p.windowGlow} />
            <rect x="286" y="48" width="2" height="2" fill="#ffffff" />
            {/* Oak door */}
            <rect x="285" y="57" width="4" height="7" fill="#3d1c0c" />
            <rect x="288" y="60" width="1" height="1" fill="#ffc421" />
          </g>
        )}

        {/* Biome Trees / Crystal Clusters */}
        <g>
          {/* Left cluster */}
          <rect x="52" y="56" width="4" height="12" fill={p.trunk} />
          <rect x="53" y="56" width="1" height="12" fill={p.trunkHi} />
          <rect x="46" y="48" width="16" height="8" fill={p.treeMid} />
          <rect x="48" y="44" width="12" height="4" fill={p.treeHi} />
          <rect x="46" y="54" width="16" height="2" fill={p.treeDark} />

          {/* Center cluster */}
          <rect x="166" y="54" width="4" height="12" fill={p.trunk} />
          <rect x="167" y="54" width="1" height="12" fill={p.trunkHi} />
          <rect x="159" y="45" width="18" height="9" fill={p.treeMid} />
          <rect x="162" y="41" width="12" height="4" fill={p.treeHi} />
          <rect x="159" y="52" width="18" height="2" fill={p.treeDark} />

          {/* Right-mid accent */}
          <rect x="234" y="60" width="3" height="12" fill={p.trunk} />
          <rect x="229" y="54" width="13" height="6" fill={p.treeMid} />
          <rect x="231" y="51" width="9" height="3" fill={p.treeHi} />
        </g>

        {/* Layer 4: Foreground Stepped Turf, Earth & Ore Veins */}
        <rect x="0" y="80" width="360" height="4" fill={p.grassTop} />
        <rect x="0" y="84" width="360" height="2" fill={p.grassTrim} />
        {/* Stepped grass notches for crisp organic pixel edge */}
        <rect x="18" y="84" width="6" height="2" fill={p.grassTop} />
        <rect x="94" y="84" width="8" height="2" fill={p.grassTop} />
        <rect x="192" y="84" width="6" height="2" fill={p.grassTop} />
        <rect x="298" y="84" width="8" height="2" fill={p.grassTop} />

        {/* Dirt strata */}
        <rect x="0" y="86" width="360" height="11" fill={p.dirt} />
        <rect x="16" y="88" width="8" height="4" fill={p.dirtDark} />
        <rect x="74" y="90" width="10" height="3" fill={p.dirtDark} />
        <rect x="148" y="87" width="9" height="4" fill={p.dirtDark} />
        <rect x="228" y="89" width="10" height="4" fill={p.dirtDark} />
        <rect x="312" y="88" width="8" height="4" fill={p.dirtDark} />

        {/* Deep stone + glowing ore veins */}
        <rect x="0" y="97" width="360" height="11" fill={p.stone} />
        <rect x="38" y="99" width="6" height="3" fill={p.ore} opacity="0.85" />
        <rect x="122" y="102" width="5" height="3" fill={p.ore} opacity="0.8" />
        <rect x="206" y="99" width="6" height="3" fill={p.ore} opacity="0.85" />
        <rect x="288" y="101" width="5" height="3" fill={p.ore} opacity="0.85" />
      </svg>
    </div>
  );
}
