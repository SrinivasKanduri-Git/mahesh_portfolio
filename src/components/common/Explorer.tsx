import { motion } from 'framer-motion';

/**
 * The hero visual: a lone explorer on a ridge, watching a distant settlement
 * under a ringed dusk planet. An original silhouette composition — evokes the
 * "walking through a world" feeling without borrowing any real artwork.
 *
 * Depth is built the way a real photograph reads at golden hour: a bloomed sun,
 * layered atmospheric haze that lightens each ridge as it recedes, lit windows
 * in the far city, a rim light on the figure, and a faint film grain + vignette
 * so the gradients don't look flatly digital.
 */
export function Explorer() {
  return (
    <svg
      viewBox="0 0 640 520"
      className="explorer-svg"
      role="img"
      aria-label="A lone explorer overlooking a distant city at dusk"
    >
      <defs>
        {/* deep dusk sky */}
        <linearGradient id="ex-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#241a3a" />
          <stop offset="28%" stopColor="#7d3f52" />
          <stop offset="52%" stopColor="#c2651a" />
          <stop offset="70%" stopColor="#f0a24a" />
          <stop offset="86%" stopColor="#f6c46a" />
          <stop offset="100%" stopColor="#e8843a" />
        </linearGradient>
        {/* the sun's soft bloom */}
        <radialGradient id="ex-bloom" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff3d6" />
          <stop offset="22%" stopColor="#ffd9a0" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#f5943d" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#f5943d" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ex-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff6e4" />
          <stop offset="60%" stopColor="#ffdca3" />
          <stop offset="100%" stopColor="#ffb86b" />
        </radialGradient>
        {/* haze that sits on the horizon and lightens the far ground */}
        <linearGradient id="ex-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffd9a0" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#ffd9a0" stopOpacity="0" />
        </linearGradient>
        {/* receding ground planes — each a touch cooler + darker */}
        <linearGradient id="ex-hill3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8a4a28" />
          <stop offset="100%" stopColor="#5f2f18" />
        </linearGradient>
        <linearGradient id="ex-hill2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a2513" />
          <stop offset="100%" stopColor="#2e160b" />
        </linearGradient>
        <linearGradient id="ex-ridge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a0d05" />
          <stop offset="100%" stopColor="#0a0705" />
        </linearGradient>
        {/* rim light warming the top edge of the foreground ridge + figure */}
        <linearGradient id="ex-rim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffb86b" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffb86b" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="ex-vignette" cx="50%" cy="46%" r="72%">
          <stop offset="55%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.5" />
        </radialGradient>
        {/* subtle film grain so the gradients read photographic, not flat */}
        <filter id="ex-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.06" />
          </feComponentTransfer>
        </filter>
        <clipPath id="ex-frame">
          <rect width="640" height="520" rx="1" />
        </clipPath>
      </defs>

      <g clipPath="url(#ex-frame)">
        <rect width="640" height="520" fill="url(#ex-sky)" />

        {/* stars, fading toward the bright horizon */}
        <g fill="#fff0d8">
          <circle cx="80" cy="46" r="1.3" opacity="0.7" />
          <circle cx="150" cy="90" r="1.6" opacity="0.6" />
          <circle cx="235" cy="54" r="1" opacity="0.5" />
          <circle cx="470" cy="70" r="1.4" opacity="0.65" />
          <circle cx="548" cy="40" r="1.1" opacity="0.55" />
          <circle cx="600" cy="110" r="1.5" opacity="0.5" />
          <circle cx="360" cy="38" r="1" opacity="0.45" />
        </g>

        {/* the sun: bloom, then a crisp disc partly sunk into the haze */}
        <circle cx="330" cy="215" r="200" fill="url(#ex-bloom)" />
        <circle cx="330" cy="205" r="62" fill="url(#ex-sun)" />
        {/* faint planetary ring, slowly breathing */}
        <motion.ellipse
          cx="330"
          cy="205"
          rx="190"
          ry="44"
          fill="none"
          stroke="#ffe9c7"
          strokeOpacity="0.35"
          strokeWidth="1.3"
          initial={{ rotate: -7 }}
          animate={{ rotate: 5 }}
          transition={{ duration: 16, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
          style={{ transformOrigin: '330px 205px' }}
        />

        {/* far mountain range, washed pale by atmosphere */}
        <path
          d="M0 300 L70 250 L120 285 L190 232 L260 288 L330 244 L410 292 L480 250 L560 290 L640 258 L640 340 L0 340 Z"
          fill="url(#ex-hill3)"
          opacity="0.55"
        />
        {/* horizon haze band over the far range */}
        <rect x="0" y="250" width="640" height="120" fill="url(#ex-haze)" />

        {/* distant city skyline with lit windows */}
        <g>
          <g fill="#26130a" opacity="0.92">
            {[372, 392, 410, 430, 450, 470, 492, 512].map((x, i) => (
              <rect key={x} x={x} y={302 - ((i * 41) % 66)} width="13" height={92 + ((i * 41) % 66)} />
            ))}
          </g>
          {/* a slender lit tower + antenna glow */}
          <rect x="432" y="238" width="4" height="150" fill="#f5943d" opacity="0.6" />
          <circle cx="434" cy="236" r="2.4" fill="#ffdca3" />
          <g fill="#ffcf8a" opacity="0.9">
            {[
              [378, 268], [398, 250], [416, 288], [436, 262],
              [456, 244], [476, 276], [498, 256], [518, 240],
              [382, 300], [420, 306], [478, 300], [500, 284],
            ].map(([x, y], i) => (
              <rect key={i} x={x} y={y} width="2.2" height="3.4" opacity={0.5 + (i % 3) * 0.18} />
            ))}
          </g>
        </g>

        {/* birds catching the last light */}
        <g stroke="#1a0d05" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6">
          <path d="M150 130 q6 -6 12 0 q6 -6 12 0" />
          <path d="M186 150 q4 -4 8 0 q4 -4 8 0" />
          <path d="M120 158 q3 -3 6 0 q3 -3 6 0" />
        </g>

        {/* mid dunes */}
        <path d="M0 356 C 150 322 320 378 470 356 C 560 344 610 360 640 350 L640 520 L0 520 Z" fill="url(#ex-hill2)" />
        <path d="M0 356 C 150 322 320 378 470 356 C 560 344 610 360 640 350" fill="none" stroke="url(#ex-rim)" strokeWidth="2" />

        {/* foreground ridge the explorer stands on */}
        <path
          d="M0 424 C 120 402 260 444 360 470 C 460 496 560 470 640 482 L640 520 L0 520 Z"
          fill="url(#ex-ridge)"
        />
        <path
          d="M0 424 C 120 402 260 444 360 470 C 460 496 560 470 640 482"
          fill="none"
          stroke="url(#ex-rim)"
          strokeWidth="1.6"
          opacity="0.7"
        />

        {/* the explorer: mid-stride with a staff, long cast shadow, warm rim light */}
        <g transform="translate(298 392)">
          {/* long shadow raking away from the sun */}
          <ellipse cx="30" cy="34" rx="52" ry="6" fill="#000" opacity="0.35" />
          <g fill="#0a0705">
            {/* back leg */}
            <path d="M4 6 L-4 34 L2 34 L10 8 Z" />
            {/* front leg, striding */}
            <path d="M10 6 L18 33 L24 33 L16 6 Z" />
            {/* torso + coat */}
            <path d="M8 -24 C -2 -22 -3 -4 2 12 L20 12 C 24 -4 20 -22 8 -24 Z" />
            {/* pack */}
            <path d="M-1 -18 C -8 -16 -8 -4 -3 2 L2 0 C -1 -8 0 -14 2 -18 Z" />
            {/* head */}
            <circle cx="9" cy="-31" r="7.4" />
            {/* forward arm to the staff */}
            <path d="M17 -14 L27 6 L24 8 L13 -12 Z" />
          </g>
          {/* staff */}
          <line x1="27" y1="-20" x2="30" y2="36" stroke="#0a0705" strokeWidth="2.2" strokeLinecap="round" />
          {/* rim light on the sun-facing edge */}
          <path
            d="M8 -24 C 16 -23 20 -10 19 10"
            fill="none"
            stroke="#ffb86b"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path d="M9 -38 a7.4 7.4 0 0 1 6 6" fill="none" stroke="#ffb86b" strokeWidth="1.2" opacity="0.7" />
        </g>

        {/* atmospheric grain + vignette to finish the frame */}
        <rect width="640" height="520" fill="#fff" filter="url(#ex-grain)" opacity="0.5" style={{ mixBlendMode: 'overlay' }} />
        <rect width="640" height="520" fill="url(#ex-vignette)" />
      </g>
    </svg>
  );
}
