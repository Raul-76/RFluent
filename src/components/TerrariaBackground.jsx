import React from 'react';

const NIGHT_STARS = [
  { x: 6, y: 8, s: 3, delay: '0s' },
  { x: 15, y: 18, s: 2, delay: '0.8s' },
  { x: 24, y: 7, s: 3, delay: '1.4s' },
  { x: 34, y: 22, s: 2, delay: '0.4s' },
  { x: 44, y: 11, s: 3, delay: '1.9s' },
  { x: 56, y: 16, s: 2, delay: '0.2s' },
  { x: 67, y: 9, s: 3, delay: '1.1s' },
  { x: 76, y: 24, s: 2, delay: '0.6s' },
  { x: 86, y: 13, s: 3, delay: '1.6s' },
  { x: 93, y: 27, s: 2, delay: '0.9s' },
  { x: 11, y: 31, s: 2, delay: '1.3s' },
  { x: 49, y: 28, s: 2, delay: '0.5s' },
  { x: 71, y: 35, s: 2, delay: '1.7s' },
  { x: 29, y: 36, s: 2, delay: '1.0s' },
];

export default function TerrariaBackground({ theme = 'light', biome = 'A1' }) {
  const isNight = theme === 'dark';

  // Subtle biome color palette for mountains & grass terrain
  const biomeColors = {
    A1: {
      hillFar: isNight ? '#1b2b52' : '#4f86b8',
      hillNear: isNight ? '#16283f' : '#3a7a5c',
      grassTop: isNight ? '#2b6a35' : '#4caf50',
      grassTrim: isNight ? '#1d4d25' : '#388e3c',
      dirt: isNight ? '#3d2614' : '#6b4423',
      dirtDark: isNight ? '#26170b' : '#4f3117',
    },
    A2: {
      hillFar: isNight ? '#192238' : '#4a6a8c',
      hillNear: isNight ? '#1e2c45' : '#3d5a73',
      grassTop: isNight ? '#0284c7' : '#38bdf8',
      grassTrim: isNight ? '#0369a1' : '#0284c7',
      dirt: isNight ? '#273142' : '#475569',
      dirtDark: isNight ? '#18202c' : '#334155',
    },
    B1: {
      hillFar: isNight ? '#152e2b' : '#357a64',
      hillNear: isNight ? '#163826' : '#2a6b3c',
      grassTop: isNight ? '#4d7c0f' : '#84cc16',
      grassTrim: isNight ? '#365314' : '#4d7c0f',
      dirt: isNight ? '#3b2412' : '#5c3415',
      dirtDark: isNight ? '#241509' : '#3f220d',
    },
    B2: {
      hillFar: isNight ? '#2d1c4d' : '#7b68ba',
      hillNear: isNight ? '#3d225c' : '#9462bd',
      grassTop: isNight ? '#a21caf' : '#e879f9',
      grassTrim: isNight ? '#701a75' : '#c026d3',
      dirt: isNight ? '#3a244f' : '#6b4984',
      dirtDark: isNight ? '#241533' : '#4c3261',
    },
  };

  const palette = biomeColors[biome] || biomeColors.A1;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
      style={{
        background: isNight
          ? 'linear-gradient(180deg, #070c1e 0%, #0e183b 48%, #19295c 82%, #1d2b57 100%)'
          : biome === 'B2'
          ? 'linear-gradient(180deg, #5d7be8 0%, #8ea8ff 52%, #d8c8ff 84%, #f0dbff 100%)'
          : 'linear-gradient(180deg, #2d87e6 0%, #5cb2f7 48%, #9ad9ff 82%, #c7ecff 100%)',
      }}
    >
      {/* Celestial Body: Pixel Sun (Day) or Pixel Moon + Twinkling Stars (Night) */}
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
          {/* Pixel Crescent Moon */}
          <svg
            width="64"
            height="64"
            viewBox="0 0 16 16"
            shapeRendering="crispEdges"
            className="pixel-art absolute top-14 right-10 sm:right-20 opacity-90"
          >
            <rect x="5" y="2" width="6" height="2" fill="#fef08a" />
            <rect x="3" y="4" width="5" height="8" fill="#fef08a" />
            <rect x="5" y="12" width="6" height="2" fill="#fef08a" />
            <rect x="8" y="10" width="4" height="2" fill="#fde047" />
            <rect x="4" y="5" width="2" height="5" fill="#ffffff" />
          </svg>
        </>
      ) : (
        <>
          {/* Pixel Sun */}
          <svg
            width="72"
            height="72"
            viewBox="0 0 16 16"
            shapeRendering="crispEdges"
            className="pixel-art absolute top-12 right-10 sm:right-24 opacity-95"
          >
            <rect x="4" y="4" width="8" height="8" fill="#f4c542" />
            <rect x="5" y="5" width="6" height="6" fill="#fff59d" />
            <rect x="7" y="1" width="2" height="2" fill="#f4c542" />
            <rect x="7" y="13" width="2" height="2" fill="#f4c542" />
            <rect x="1" y="7" width="2" height="2" fill="#f4c542" />
            <rect x="13" y="7" width="2" height="2" fill="#f4c542" />
          </svg>

          {/* Blocky Terraria Clouds */}
          <svg
            width="136"
            height="48"
            viewBox="0 0 34 12"
            shapeRendering="crispEdges"
            className="pixel-art absolute top-16 left-[8%] opacity-85"
          >
            <rect x="6" y="2" width="14" height="3" fill="#ffffff" />
            <rect x="2" y="5" width="26" height="4" fill="#ffffff" />
            <rect x="0" y="7" width="32" height="3" fill="#e2f2ff" />
            <rect x="4" y="9" width="24" height="2" fill="#c9e4fa" />
          </svg>

          <svg
            width="104"
            height="36"
            viewBox="0 0 26 10"
            shapeRendering="crispEdges"
            className="pixel-art absolute top-28 right-[24%] opacity-75 hidden sm:block"
          >
            <rect x="5" y="1" width="12" height="3" fill="#ffffff" />
            <rect x="2" y="4" width="20" height="3" fill="#ffffff" />
            <rect x="0" y="6" width="24" height="3" fill="#d9eeff" />
          </svg>
        </>
      )}

      {/* Pixel Mountains + Biome Horizon + Grass/Dirt Blocks along bottom */}
      <svg
        viewBox="0 0 320 90"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        className="pixel-art absolute bottom-0 inset-x-0 w-full h-44 sm:h-56"
      >
        {/* Far Stepped Pixel Mountains */}
        <polygon
          points="0,90 0,54 20,54 20,42 40,42 40,30 64,30 64,42 84,42 84,52 116,52 116,36 144,36 144,24 172,24 172,38 200,38 200,50 232,50 232,32 264,32 264,44 292,44 292,52 320,52 320,90"
          fill={palette.hillFar}
          opacity="0.82"
        />

        {/* Near Rolling Pixel Hills */}
        <polygon
          points="0,90 0,66 36,66 36,58 76,58 76,66 128,66 128,56 178,56 178,64 236,64 236,54 284,54 284,64 320,64 320,90"
          fill={palette.hillNear}
          opacity="0.9"
        />

        {/* Pixel Trees Silhouettes on Hills */}
        <rect x="48" y="48" width="4" height="10" fill={palette.dirtDark} />
        <rect x="44" y="42" width="12" height="7" fill={palette.grassTop} />
        <rect x="46" y="38" width="8" height="4" fill={palette.grassTrim} />

        <rect x="148" y="46" width="4" height="10" fill={palette.dirtDark} />
        <rect x="144" y="40" width="12" height="7" fill={palette.grassTop} />
        <rect x="146" y="36" width="8" height="4" fill={palette.grassTrim} />

        <rect x="256" y="44" width="4" height="10" fill={palette.dirtDark} />
        <rect x="252" y="38" width="12" height="7" fill={palette.grassTop} />
        <rect x="254" y="34" width="8" height="4" fill={palette.grassTrim} />

        {/* Terraria Grass Top Layer */}
        <rect x="0" y="72" width="320" height="4" fill={palette.grassTop} />
        <rect x="0" y="76" width="320" height="2" fill={palette.grassTrim} />

        {/* Dirt Blocks Layer */}
        <rect x="0" y="78" width="320" height="12" fill={palette.dirt} />
        <rect x="12" y="81" width="6" height="4" fill={palette.dirtDark} />
        <rect x="46" y="84" width="8" height="4" fill={palette.dirtDark} />
        <rect x="92" y="80" width="6" height="3" fill={palette.dirtDark} />
        <rect x="140" y="83" width="10" height="4" fill={palette.dirtDark} />
        <rect x="196" y="80" width="6" height="4" fill={palette.dirtDark} />
        <rect x="248" y="83" width="8" height="4" fill={palette.dirtDark} />
        <rect x="292" y="81" width="6" height="3" fill={palette.dirtDark} />
      </svg>
    </div>
  );
}
