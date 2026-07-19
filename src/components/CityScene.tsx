import type { City } from '../engine/types';

/**
 * A flat-colour comic backdrop for a city: sky, sun, drifting clouds,
 * a generic skyline in the city's accent colour, and the landmark emoji
 * front and centre.
 */
export function CityScene({ city, height = 190 }: { city: City; height?: number }) {
  return (
    <div
      style={{
        position: 'relative',
        height,
        overflow: 'hidden',
        border: '3px solid var(--ink)',
        borderRadius: 18,
        boxShadow: '6px 6px 0 rgba(29, 39, 51, 0.25)',
        background: `linear-gradient(${city.palette.sky}, ${lighten(city.palette.sky)})`,
      }}
    >
      {/* sun */}
      <div
        style={{
          position: 'absolute',
          top: 14,
          right: 20,
          width: 44,
          height: 44,
          borderRadius: '50%',
          background: 'var(--sunny)',
          border: '3px solid var(--ink)',
        }}
      />
      {/* clouds */}
      <span style={{ position: 'absolute', top: 16, left: '12%', fontSize: '1.8rem' }}>☁️</span>
      <span style={{ position: 'absolute', top: 44, left: '55%', fontSize: '1.3rem' }}>☁️</span>

      {/* skyline */}
      <svg
        viewBox="0 0 400 90"
        preserveAspectRatio="none"
        style={{ position: 'absolute', bottom: 34, left: 0, width: '100%', height: 80 }}
      >
        <path
          d="M0 90 L0 55 L30 55 L30 35 L55 35 L55 60 L85 60 L85 25 L110 25 L110 50 L140 50
             L140 40 L170 40 L170 65 L200 65 L200 30 L230 30 L230 55 L260 55 L260 45 L290 45
             L290 20 L315 20 L315 55 L345 55 L345 38 L375 38 L375 60 L400 60 L400 90 Z"
          fill={city.palette.accent}
          opacity="0.55"
        />
      </svg>

      {/* ground */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          height: 38,
          background: city.palette.ground,
          borderTop: '3px solid var(--ink)',
        }}
      />

      {/* landmark */}
      <span
        className="bob"
        style={{
          position: 'absolute',
          bottom: 16,
          left: '50%',
          marginLeft: '-2.6rem',
          fontSize: '5.2rem',
          lineHeight: 1,
          filter: 'drop-shadow(4px 4px 0 rgba(29,39,51,0.3))',
        }}
      >
        {city.emoji}
      </span>
    </div>
  );
}

/** Blend a hex colour towards white for a soft sky gradient. */
function lighten(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c: number) => Math.round(c + (255 - c) * 0.55);
  const r = mix((n >> 16) & 255);
  const g = mix((n >> 8) & 255);
  const b = mix(n & 255);
  return `rgb(${r}, ${g}, ${b})`;
}
