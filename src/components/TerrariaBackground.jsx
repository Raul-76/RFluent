import React from 'react';

const NIGHT_STARS = [
  { x: 5, y: 7, s: 3, delay: '0s' },
  { x: 14, y: 17, s: 2, delay: '0.8s' },
  { x: 23, y: 6, s: 3, delay: '1.4s' },
  { x: 33, y: 21, s: 2, delay: '0.4s' },
  { x: 43, y: 10, s: 3, delay: '1.9s' },
  { x: 55, y: 15, s: 2, delay: '0.2s' },
  { x: 66, y: 8, s: 3, delay: '1.1s' },
  { x: 75, y: 23, s: 2, delay: '0.6s' },
  { x: 86, y: 12, s: 3, delay: '1.6s' },
  { x: 93, y: 26, s: 2, delay: '0.9s' },
  { x: 11, y: 31, s: 2, delay: '1.3s' },
  { x: 49, y: 28, s: 2, delay: '0.5s' },
  { x: 71, y: 34, s: 2, delay: '1.7s' },
  { x: 29, y: 36, s: 2, delay: '1.0s' },
  { x: 82, y: 38, s: 2, delay: '0.3s' },
];

const FIREFLIES = [
  { x: 18, y: 76, delay: '0.2s' },
  { x: 42, y: 72, delay: '1.1s' },
  { x: 68, y: 78, delay: '0.6s' },
  { x: 85, y: 74, delay: '1.7s' },
];

export default function TerrariaBackground({ theme = 'light', biome = 'A1' }) {
  const isNight = theme === 'dark';

  const biomeColors = {
    A1: {
      hillFar: isNight ? '#1b2b52' : '#4a84b8',
      hillNear: isNight ? '#162940' : '#357857',
      treeLeaf: isNight ? '#21592c' : '#3ea846',
      treeLeafHi: isNight ? '#2e7d32' : '#66cf6a',
      trunk: isNight ? '#3d2412' : '#6b4423',
      grassTop: isNight ? '#2b6a35' : '#4caf50',
      grassTrim: isNight ? '#1d4d25' : '#358539',
      dirt: isNight ? '#3d2614' : '#6b4423',
      dirtDark: isNight ? '#26170b' : '#4f3117',
      stone: isNight ? '#21293b' : '#576478',
      ore: '#f4c542',
    },
    A2: {
      hillFar: isNight ? '#172036' : '#49688a',
      hillNear: isNight ? '#1d2b45' : '#395570',
      treeLeaf: isNight ? '#0369a1' : '#38bdf8',
      treeLeafHi: isNight ? '#38bdf8' : '#bae6fd',
      trunk: isNight ? '#334155' : '#475569',
      grassTop: isNight ? '#0284c7' : '#38bdf8',
      grassTrim: isNight ? '#0369a1' : '#0284c7',
      dirt: isNight ? '#273142' : '#475569',
      dirtDark: isNight ? '#18202c' : '#334155',
      stone: isNight ? '#141a26' : '#3b4759',
      ore: '#7dd3fc',
    },
    B1: {
      hillFar: isNight ? '#142d2a' : '#2f7861',
      hillNear: isNight ? '#153825' : '#256939',
      treeLeaf: isNight ? '#3f6212' : '#65a30d',
      treeLeafHi: isNight ? '#65a30d' : '#a3e635',
      trunk: isNight ? '#422006' : '#713f12',
      grassTop: isNight ? '#4d7c0f' : '#84cc16',
      grassTrim: isNight ? '#365314' : '#4d7c0f',
      dirt: isNight ? '#3b2412' : '#5c3415',
      dirtDark: isNight ? '#241509' : '#3f220d',
      stone: isNight ? '#1e2c24' : '#44594a',
      ore: '#bef264',
    },
    B2: {
      hillFar: isNight ? '#2c1b4d' : '#7a66ba',
      hillNear: isNight ? '#3c215c' : '#945ebd',
      treeLeaf: isNight ? '#9333ea' : '#e879f9',
      treeLeafHi: isNight ? '#e879f9' : '#fbcfe8',
      trunk: isNight ? '#4c1d95' : '#7e57a6',
      grassTop: isNight ? '#a21caf' : '#e879f9',
      grassTrim: isNight ? '#701a75' : '#c026d3',
      dirt: isNight ? '#3a244f' : '#6b4984',
      dirtDark: isNight ? '#241533' : '#4c3261',
      stone: isNight ? '#24193d' : '#584478',
      ore: '#f4c542',
    },
  };

  const p = biomeColors[biome] || biomeColors.A1;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
      style={{
        background: isNight
          ? 'linear-gradient(180deg, #060a1a 0%, #0d1738 44%, #172757 78%, #1c2c5c 100%)'
          : biome === 'B2'
          ? 'linear-gradient(180deg, #5673e3 0%, #8aa5ff 46%, #d8c6ff 78%, #f2deff 100%)'
          : 'linear-gradient(180deg, #2580e0 0%, #52aef5 46%, #94d7ff 78%, #c7edff 100%)',
      }}
    >
      {/* Celestial Body: Pixel Sun / Moon + Night Stars + Fireflies */}
      {isNight ? (
        <>
          {NIGHT_STARS.map((st, idx) => (
            <div
              key={idx}
              className="absolute bg-[#fef9c3] animate-twinkle"
              style={{
                left: `${st.x}%`,
                top: `${st.y}%`,
                width: `${st.s * 2}px`,
                height: `${st.s * 2}px`,
                animationDelay: st.delay,
              }}
            />
          ))}
          {FIREFLIES.map((ff, idx) => (
            <div
              key={idx}
              className="absolute w-1.5 h-1.5 bg-[#f4c542] animate-twinkle"
              style={{
                left: `${ff.x}%`,
                top: `${ff.y}%`,
                animationDelay: ff.delay,
                boxShadow: '0 0 6px #f4c542',
              }}
            />
          ))}
          {/* Detailed Pixel Moon */}
          <svg
            width="68"
            height="68"
            viewBox="0 0 16 16"
            shapeRendering="crispEdges"
            className="pixel-art absolute top-14 right-8 sm:right-20 opacity-95"
          >
            <rect x="5" y="1" width="6" height="2" fill="#fef08a" />
            <rect x="3" y="3" width="5" height="10" fill="#fef08a" />
            <rect x="5" y="13" width="6" height="2" fill="#fef08a" />
            <rect x="8" y="11" width="4" height="2" fill="#fde047" />
            <rect x="4" y="4" width="2" height="6" fill="#ffffff" />
            <rect x="6" y="11" width="2" height="1" fill="#eab308" />
          </svg>
        </>
      ) : (
        <>
          {/* Detailed Pixel Sun */}
          <svg
            width="76"
            height="76"
            viewBox="0 0 16 16"
            shapeRendering="crispEdges"
            className="pixel-art absolute top-12 right-8 sm:right-20 opacity-95"
          >
            <rect x="4" y="4" width="8" height="8" fill="#f4c542" />
            <rect x="5" y="5" width="6" height="6" fill="#fff59d" />
            <rect x="6" y="6" width="3" height="3" fill="#ffffff" />
            <rect x="7" y="1" width="2" height="2" fill="#f4c542" />
            <rect x="7" y="13" width="2" height="2" fill="#f4c542" />
            <rect x="1" y="7" width="2" height="2" fill="#f4c542" />
            <rect x="13" y="7" width="2" height="2" fill="#f4c542" />
            <rect x="2" y="2" width="2" height="2" fill="#ff9800" />
            <rect x="12" y="2" width="2" height="2" fill="#ff9800" />
            <rect x="2" y="12" width="2" height="2" fill="#ff9800" />
            <rect x="12" y="12" width="2" height="2" fill="#ff9800" />
          </svg>

          {/* Classic Terraria Blocky Clouds */}
          <svg
            width="144"
            height="50"
            viewBox="0 0 36 12"
            shapeRendering="crispEdges"
            className="pixel-art absolute top-16 left-[8%] opacity-90"
          >
            <rect x="7" y="1" width="14" height="3" fill="#ffffff" />
            <rect x="3" y="4" width="26" height="4" fill="#ffffff" />
            <rect x="0" y="7" width="34" height="3" fill="#e2f2ff" />
            <rect x="4" y="9" width="26" height="2" fill="#c3e0f7" />
          </svg>

          <svg
            width="108"
            height="38"
            viewBox="0 0 27 10"
            shapeRendering="crispEdges"
            className="pixel-art absolute top-32 right-[22%] opacity-80 hidden sm:block"
          >
            <rect x="5" y="1" width="12" height="3" fill="#ffffff" />
            <rect x="2" y="4" width="21" height="3" fill="#ffffff" />
            <rect x="0" y="6" width="25" height="3" fill="#d9eeff" />
          </svg>
        </>
      )}

      {/* Terraria Floating Sky Island (subtle upper-left RPG landmark on md+) */}
      <svg
        width="124"
        height="72"
        viewBox="0 0 31 18"
        shapeRendering="crispEdges"
        className={`pixel-art absolute top-28 left-[18%] hidden md:block ${
          isNight ? 'opacity-45' : 'opacity-85'
        }`}
      >
        {/* Tiny Pixel Tree on Sky Island */}
        <rect x="14" y="2" width="4" height="3" fill={p.treeLeafHi} />
        <rect x="13" y="4" width="6" height="2" fill={p.treeLeaf} />
        <rect x="15" y="6" width="2" height="3" fill={p.trunk} />
        {/* Island Grass & Dirt */}
        <rect x="6" y="9" width="19" height="2" fill={p.grassTop} />
        <rect x="8" y="11" width="15" height="2" fill={p.dirt} />
        {/* Cloud Cushion Base */}
        <rect x="4" y="12" width="23" height="2" fill={isNight ? '#334155' : '#ffffff'} />
        <rect x="7" y="14" width="17" height="2" fill={isNight ? '#1e293b' : '#dbeafe'} />
        <rect x="11" y="16" width="9" height="1" fill={isNight ? '#1e293b' : '#bfdbfe'} />
      </svg>

      {/* Pixel Mountains + Guide's Cottage + Biome Trees + Multi-Strata Underground */}
      <svg
        viewBox="0 0 320 96"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        className="pixel-art absolute bottom-0 inset-x-0 w-full h-48 sm:h-60"
      >
        {/* Far Stepped Pixel Mountains */}
        <polygon
          points="0,96 0,56 18,56 18,44 38,44 38,30 64,30 64,44 86,44 86,52 114,52 114,36 142,36 142,22 172,22 172,38 202,38 202,50 232,50 232,32 264,32 264,44 294,44 294,52 320,52 320,96"
          fill={p.hillFar}
          opacity="0.82"
        />

        {/* Near Rolling Terraria Hills */}
        <polygon
          points="0,96 0,68 34,68 34,60 76,60 76,68 124,68 124,58 178,58 178,66 234,66 234,56 286,56 286,66 320,66 320,96"
          fill={p.hillNear}
          opacity="0.92"
        />

        {/* Terraria Wooden Guide's Cottage on Right Hill */}
        <g>
          {/* Chimney */}
          <rect x="266" y="45" width="3" height="6" fill="#64748b" />
          <rect x="267" y="42" width="2" height="2" fill={isNight ? '#94a3b8' : '#e2e8f0'} opacity="0.7" />
          {/* Roof */}
          <rect x="252" y="49" width="18" height="2" fill="#8d5524" />
          <rect x="254" y="47" width="14" height="2" fill="#a86932" />
          {/* Wooden Cabin Walls */}
          <rect x="254" y="51" width="14" height="8" fill="#6b4423" />
          <rect x="254" y="51" width="14" height="1" fill="#4f3117" />
          {/* Glowing Window (warm amber lantern glow!) */}
          <rect x="261" y="53" width="4" height="3" fill={isNight ? '#f4c542' : '#fef08a'} />
          <rect x="262" y="54" width="2" height="1" fill="#ffffff" />
          {/* Door */}
          <rect x="256" y="54" width="3" height="5" fill="#472b14" />
        </g>

        {/* Terraria Biome Trees */}
        <g>
          <rect x="46" y="50" width="4" height="11" fill={p.trunk} />
          <rect x="41" y="42" width="14" height="8" fill={p.treeLeaf} />
          <rect x="43" y="38" width="10" height="4" fill={p.treeLeafHi} />

          <rect x="148" y="48" width="4" height="11" fill={p.trunk} />
          <rect x="142" y="40" width="16" height="8" fill={p.treeLeaf} />
          <rect x="145" y="36" width="10" height="4" fill={p.treeLeafHi} />

          <rect x="210" y="54" width="3" height="12" fill={p.trunk} />
          <rect x="206" y="48" width="11" height="6" fill={p.treeLeaf} />
          <rect x="208" y="45" width="7" height="3" fill={p.treeLeafHi} />
        </g>

        {/* Terraria Grass Top Layer (Stepped Pixel Tiles) */}
        <rect x="0" y="72" width="320" height="4" fill={p.grassTop} />
        <rect x="0" y="76" width="320" height="2" fill={p.grassTrim} />

        {/* Dirt Strata */}
        <rect x="0" y="78" width="320" height="9" fill={p.dirt} />
        <rect x="14" y="80" width="7" height="4" fill={p.dirtDark} />
        <rect x="64" y="82" width="9" height="3" fill={p.dirtDark} />
        <rect x="128" y="79" width="8" height="4" fill={p.dirtDark} />
        <rect x="204" y="81" width="9" height="4" fill={p.dirtDark} />
        <rect x="276" y="80" width="7" height="4" fill={p.dirtDark} />

        {/* Underground Stone Layer + Glowing Pixel Ore Veins! */}
        <rect x="0" y="87" width="320" height="9" fill={p.stone} />
        <rect x="34" y="89" width="5" height="3" fill={p.ore} opacity="0.85" />
        <rect x="108" y="91" width="4" height="3" fill={p.ore} opacity="0.8" />
        <rect x="182" y="89" width="6" height="3" fill={p.ore} opacity="0.85" />
        <rect x="252" y="90" width="5" height="3" fill={p.ore} opacity="0.85" />
      </svg>
    </div>
  );
}
