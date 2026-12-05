import type { CSSProperties } from 'react';

interface FloatingRosesProps {
  celebration?: boolean;
}

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  driftX: string;
  spinDeg: string;
  opacity: number;
  color: string;
}

interface RoseSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  driftX: string;
  spinDeg: string;
  opacity: number;
  variant: 'pink' | 'purple' | 'rose';
}

const PETALS: PetalSpec[] = [
  { id: 1, left: '6%', size: 18, duration: '14s', delay: '0s', driftX: '48px', spinDeg: '290deg', opacity: 0.7, color: '#f472b6' },
  { id: 2, left: '14%', size: 14, duration: '18s', delay: '-4s', driftX: '-36px', spinDeg: '380deg', opacity: 0.55, color: '#e879f9' },
  { id: 3, left: '23%', size: 22, duration: '15s', delay: '-8s', driftX: '64px', spinDeg: '240deg', opacity: 0.68, color: '#fb7185' },
  { id: 4, left: '32%', size: 16, duration: '19s', delay: '-2s', driftX: '-50px', spinDeg: '310deg', opacity: 0.5, color: '#c084fc' },
  { id: 5, left: '41%', size: 20, duration: '13s', delay: '-11s', driftX: '42px', spinDeg: '275deg', opacity: 0.72, color: '#ec4899' },
  { id: 6, left: '52%', size: 15, duration: '17s', delay: '-6s', driftX: '-45px', spinDeg: '350deg', opacity: 0.58, color: '#f9a8d4' },
  { id: 7, left: '63%', size: 21, duration: '15s', delay: '-1s', driftX: '55px', spinDeg: '260deg', opacity: 0.65, color: '#d946ef' },
  { id: 8, left: '72%', size: 16, duration: '20s', delay: '-9s', driftX: '-38px', spinDeg: '330deg', opacity: 0.52, color: '#fb7185' },
  { id: 9, left: '81%', size: 19, duration: '14s', delay: '-5s', driftX: '44px', spinDeg: '295deg', opacity: 0.68, color: '#f472b6' },
  { id: 10, left: '91%', size: 15, duration: '16s', delay: '-12s', driftX: '-52px', spinDeg: '340deg', opacity: 0.6, color: '#a855f7' },
  { id: 11, left: '19%', size: 17, duration: '17s', delay: '-14s', driftX: '34px', spinDeg: '300deg', opacity: 0.54, color: '#f43f5e' },
  { id: 12, left: '57%', size: 22, duration: '14s', delay: '-3s', driftX: '-32px', spinDeg: '260deg', opacity: 0.64, color: '#e879f9' },
  { id: 13, left: '86%', size: 18, duration: '18s', delay: '-7s', driftX: '40px', spinDeg: '310deg', opacity: 0.56, color: '#f9a8d4' },
  { id: 14, left: '46%', size: 14, duration: '15s', delay: '-10s', driftX: '58px', spinDeg: '360deg', opacity: 0.5, color: '#fb7185' },
];

const CELEBRATION_EXTRA_PETALS: PetalSpec[] = [
  { id: 101, left: '10%', size: 22, duration: '11s', delay: '-1s', driftX: '70px', spinDeg: '320deg', opacity: 0.85, color: '#f472b6' },
  { id: 102, left: '28%', size: 18, duration: '10s', delay: '-5s', driftX: '-55px', spinDeg: '290deg', opacity: 0.8, color: '#fb7185' },
  { id: 103, left: '48%', size: 24, duration: '12s', delay: '-3s', driftX: '45px', spinDeg: '350deg', opacity: 0.85, color: '#e879f9' },
  { id: 104, left: '68%', size: 20, duration: '11s', delay: '-7s', driftX: '-65px', spinDeg: '280deg', opacity: 0.8, color: '#ec4899' },
  { id: 105, left: '88%', size: 22, duration: '10s', delay: '-2s', driftX: '50px', spinDeg: '310deg', opacity: 0.82, color: '#f9a8d4' },
];

const FLOATING_ROSES: RoseSpec[] = [
  { id: 1, left: '8%', size: 42, duration: '24s', delay: '-3s', driftX: '35px', spinDeg: '28deg', opacity: 0.42, variant: 'pink' },
  { id: 2, left: '24%', size: 34, duration: '28s', delay: '-12s', driftX: '-42px', spinDeg: '-22deg', opacity: 0.34, variant: 'purple' },
  { id: 3, left: '47%', size: 38, duration: '26s', delay: '-7s', driftX: '28px', spinDeg: '32deg', opacity: 0.36, variant: 'rose' },
  { id: 4, left: '70%', size: 44, duration: '25s', delay: '-16s', driftX: '-36px', spinDeg: '-28deg', opacity: 0.4, variant: 'pink' },
  { id: 5, left: '88%', size: 36, duration: '29s', delay: '-20s', driftX: '30px', spinDeg: '24deg', opacity: 0.35, variant: 'purple' },
];

function RoseBlossomSvg({ size, variant }: { size: number; variant: RoseSpec['variant'] }) {
  const palette =
    variant === 'pink'
      ? { outer: '#ec4899', mid: '#f472b6', inner: '#fbcfe8', leaf: '#6d28d9' }
      : variant === 'purple'
        ? { outer: '#9333ea', mid: '#c084fc', inner: '#f5d0fe', leaf: '#be185d' }
        : { outer: '#e11d48', mid: '#fb7185', inner: '#ffe4e6', leaf: '#7e22ce' };

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path
        d="M15 44C9 40 8 31 15 28C19 26 23 32 22 39C21 44 17 45 15 44Z"
        fill={palette.leaf}
        fillOpacity="0.65"
      />
      <path
        d="M49 44C55 40 56 31 49 28C45 26 41 32 42 39C43 44 47 45 49 44Z"
        fill={palette.leaf}
        fillOpacity="0.65"
      />
      <circle cx="32" cy="31" r="18" fill={palette.outer} fillOpacity="0.88" />
      <path
        d="M32 14C22 14 15 22 17 32C19 41 28 47 37 45C45 43 49 34 46 25C43 17 38 14 32 14Z"
        fill={palette.mid}
        fillOpacity="0.85"
      />
      <path
        d="M32 19C25 19 21 25 22 31C23 37 29 41 35 40C41 39 43 32 41 26C39 21 36 19 32 19Z"
        fill={palette.inner}
        fillOpacity="0.82"
      />
      <path
        d="M27 28C27 24.5 31 23 34 25C36.5 26.8 36 31 32.5 32.5C29.5 33.8 27 31 27 28Z"
        fill={palette.outer}
        fillOpacity="0.9"
      />
    </svg>
  );
}

export function FloatingRoses({ celebration = false }: FloatingRosesProps) {
  const activePetals = celebration ? [...PETALS, ...CELEBRATION_EXTRA_PETALS] : PETALS;

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Ambient soft glowing orbs */}
      <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />
      <div className="absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-pink-500/20 blur-3xl" />
      <div className="absolute -bottom-28 left-1/3 h-80 w-80 rounded-full bg-fuchsia-600/15 blur-3xl" />

      {/* Drifting full rose blossoms */}
      {FLOATING_ROSES.map((rose) => {
        const style = {
          left: rose.left,
          '--duration': celebration ? '18s' : rose.duration,
          '--delay': rose.delay,
          '--drift-x': rose.driftX,
          '--spin-deg': rose.spinDeg,
          '--rose-opacity': celebration ? Math.min(0.65, rose.opacity + 0.2) : rose.opacity,
          '--rose-scale': celebration ? '1.15' : '1',
        } as CSSProperties;

        return (
          <div key={`rose-${rose.id}`} className="animate-rose-float absolute top-0" style={style}>
            <RoseBlossomSvg size={rose.size} variant={rose.variant} />
          </div>
        );
      })}

      {/* Falling rose petals */}
      {activePetals.map((petal) => {
        const style = {
          left: petal.left,
          '--duration': petal.duration,
          '--delay': petal.delay,
          '--drift-x': petal.driftX,
          '--spin-deg': petal.spinDeg,
          '--petal-opacity': petal.opacity,
        } as CSSProperties;

        return (
          <div key={`petal-${petal.id}`} className="animate-petal-fall absolute top-0" style={style}>
            <svg
              width={petal.size}
              height={petal.size * 1.25}
              viewBox="0 0 24 30"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 1C6.5 6.5 2 13 2.5 19.5C3 25.5 7.5 28.5 12 28.5C16.5 28.5 21 25.5 21.5 19.5C22 13 17.5 6.5 12 1Z"
                fill={petal.color}
                fillOpacity="0.82"
              />
              <path
                d="M12 4C9.5 9.5 8.5 16 11.5 24"
                stroke="#fff1f5"
                strokeOpacity="0.35"
                strokeWidth="1"
                strokeLinecap="round"
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
}
