import { memo } from 'react';
import type { JSX } from 'react';
import { ParticleField } from './ParticleField';

/**
 * Ambient background layers. Each scene names one via config; the world evolves
 * visually as the camera travels. All layers are pure CSS/SVG (or one cheap
 * canvas) so they stay on the compositor and hold 60fps.
 */

const BlueprintGrid = () => (
  <svg className="bg-svg" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1600 900">
    <defs>
      <pattern id="bp" width="48" height="48" patternUnits="userSpaceOnUse">
        <path d="M48 0H0V48" fill="none" stroke="currentColor" strokeWidth="0.5" />
      </pattern>
      <radialGradient id="bpfade" cx="50%" cy="45%" r="70%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
      <mask id="bpmask">
        <rect width="1600" height="900" fill="url(#bpfade)" />
      </mask>
    </defs>
    <g className="text-accent/20" mask="url(#bpmask)">
      <rect width="1600" height="900" fill="url(#bp)" />
    </g>
  </svg>
);

const IsometricCity = () => (
  <svg className="bg-svg bg-right" viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice">
    <g className="text-accent/40" fill="none" stroke="currentColor" strokeWidth="1.1">
      {Array.from({ length: 5 }).map((_, r) =>
        Array.from({ length: 5 }).map((_, c) => {
          const x = 400 + (c - r) * 60;
          const y = 320 + (c + r) * 34;
          const h = 30 + ((r * 5 + c) % 4) * 26;
          return (
            <g key={`${r}-${c}`} opacity={0.5 + ((r + c) % 3) * 0.15}>
              <path d={`M${x} ${y} l60 34 l0 ${-h} l-60 -34 Z`} />
              <path d={`M${x} ${y} l-60 34 l0 ${-h} l60 -34 Z`} />
              <path d={`M${x} ${y - h} l60 -34 l-60 -34 l-60 34 Z`} className="fill-accent/10" />
            </g>
          );
        }),
      )}
    </g>
  </svg>
);

const WorldMap = () => (
  <svg className="bg-svg" viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice">
    <g className="text-accent/50">
      {/* dotted landmass suggestion */}
      {Array.from({ length: 460 }).map((_, i) => {
        const x = (i * 61) % 1200;
        const y = ((i * 37) % 500) + 30;
        const band = Math.sin(x / 120) * 60 + 280;
        if (Math.abs(y - band) > 120) return null;
        return <circle key={i} cx={x} cy={y} r="1.6" fill="currentColor" opacity="0.35" />;
      })}
      {[
        ['M250 250 Q500 80 720 220', '0s'],
        ['M300 320 Q650 500 980 300', '1.1s'],
        ['M220 300 Q480 420 760 360', '2.2s'],
      ].map(([d, delay], i) => (
        <g key={i}>
          <path d={d as string} fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" />
          <circle r="3.5" fill="var(--accent-glow)">
            <animateMotion dur="3.6s" begin={delay} repeatCount="indefinite" path={d as string} />
          </circle>
        </g>
      ))}
    </g>
  </svg>
);

const WaveField = () => (
  <svg className="bg-svg" viewBox="0 0 1200 400" preserveAspectRatio="none">
    {Array.from({ length: 6 }).map((_, i) => (
      <path
        key={i}
        className="wave-path"
        style={{ animationDelay: `${i * 0.4}s`, opacity: 0.12 + i * 0.05 }}
        d={`M0 ${200 + i * 6} C 300 ${120 + i * 10}, 600 ${280 - i * 6}, 1200 ${200 + i * 4}`}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.2"
      />
    ))}
  </svg>
);

const Constellation = () => <ParticleField variant="constellation" />;
const InfiniteCanvas = () => (
  <svg className="bg-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
    <defs>
      <pattern id="dots" width="40" height="40" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.3" fill="currentColor" />
      </pattern>
    </defs>
    <rect width="1600" height="900" fill="url(#dots)" className="text-accent/15" />
  </svg>
);

const Rail = () => (
  <svg className="bg-svg" viewBox="0 0 1600 200" preserveAspectRatio="xMidYMid slice">
    <line x1="0" y1="100" x2="1600" y2="100" stroke="var(--accent)" strokeOpacity="0.2" strokeWidth="1.4" strokeDasharray="2 10" />
  </svg>
);

const SignalPulse = () => (
  <svg className="bg-svg" viewBox="0 0 900 900" preserveAspectRatio="xMidYMid slice">
    {[0, 1, 2].map((i) => (
      <circle key={i} className="pulse-ring" style={{ animationDelay: `${i * 1.3}s` }} cx="450" cy="450" r="80" fill="none" stroke="var(--accent)" strokeWidth="1.2" />
    ))}
  </svg>
);

const layers: Record<string, () => JSX.Element> = {
  'dusk-horizon': () => <ParticleField variant="embers" />,
  'dusk-explorer': () => <ParticleField variant="embers" />,
  blueprint: BlueprintGrid,
  rail: Rail,
  'isometric-city': IsometricCity,
  'infinite-canvas': InfiniteCanvas,
  'world-map': WorldMap,
  constellation: Constellation,
  wavefield: WaveField,
  'signal-pulse': SignalPulse,
};

export const BackgroundLayer = memo(function BackgroundLayer({ name }: { name: string }) {
  const Layer = layers[name];
  return (
    <div className="bg-layer">
      <div className="bg-dusk" aria-hidden />
      {Layer && <Layer />}
    </div>
  );
});
