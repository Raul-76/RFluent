import React from 'react';

const BASE_URL = import.meta.env?.BASE_URL || './';

/**
 * Logotipo oficial R-Fluent em Pixel Art 16-bit (placa cozy fantasy):
 * Moldura de carvalho arredondado, cantoneiras ornamentadas com gemas douradas,
 * vinhas, flores, vagalumes, balão dourado com livro verde e tipografia R-Fluent.
 */
export function RFluentFramedSvg({
  width = 248,
  height,
  className = '',
  ...props
}) {
  const computedHeight = height ?? Math.round((width * 280) / 640);
  return (
    <img
      src={`${BASE_URL}logo.png`}
      alt="R-Fluent"
      width={width}
      height={computedHeight}
      decoding="async"
      draggable={false}
      style={{ imageRendering: 'auto', width: `${width}px`, height: 'auto' }}
      className={`block max-w-full shrink-0 select-none ${className}`}
      {...props}
    />
  );
}

/**
 * Emblema compacto R-Fluent (balão dourado com livro verde aberto e marcador vermelho)
 * otimizado para mobile (< 640px) e favicon sem ruído visual.
 */
export function PixelRFEmblemSvg({ size = 40, className = '', ...props }) {
  return (
    <img
      src={`${BASE_URL}favicon.png`}
      alt="R-Fluent"
      width={size}
      height={size}
      decoding="async"
      draggable={false}
      style={{ imageRendering: 'auto', width: `${size}px`, height: `${size}px` }}
      className={`block shrink-0 select-none object-contain ${className}`}
      {...props}
    />
  );
}
