import { useState, type ReactNode } from 'react';

/**
 * Character portrait with a user-supplied image override.
 *
 * If `public/art/<id>.png` exists it is shown; otherwise the fallback
 * (SVG art or an emoji sticker) renders. This lets the family drop in
 * their own saved artwork without any code changes.
 */
export function Portrait({
  id,
  size = 96,
  fallback,
  tilt = 0,
}: {
  id: string;
  size?: number;
  fallback: ReactNode;
  tilt?: number;
}) {
  const [missing, setMissing] = useState(false);
  const base = import.meta.env.BASE_URL;

  if (missing) {
    return <span style={{ transform: `rotate(${tilt}deg)`, display: 'inline-block' }}>{fallback}</span>;
  }
  return (
    <img
      src={`${base}art/${id}.png`}
      alt=""
      width={size}
      height={size}
      style={{
        objectFit: 'contain',
        transform: `rotate(${tilt}deg)`,
      }}
      onError={() => setMissing(true)}
    />
  );
}

/** Emoji rendered as a chunky comic sticker. */
export function EmojiSticker({
  emoji,
  size = 72,
  background = '#fff',
}: {
  emoji: string;
  size?: number;
  background?: string;
}) {
  return (
    <span
      className="sticker"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.55,
        background,
      }}
    >
      {emoji}
    </span>
  );
}
