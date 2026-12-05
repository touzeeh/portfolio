import React from 'react';

/**
 * Subtle organic snow crest resting delicately on the top edge of frosted panels
 */
export const SnowCap: React.FC<{ variant?: 'wide' | 'compact' }> = ({ variant = 'wide' }) => {
  return (
    <div
      className="pointer-events-none absolute -top-[1px] inset-x-4 h-[7px] overflow-visible z-20"
      aria-hidden="true"
    >
      <svg
        viewBox={variant === 'wide' ? '0 0 400 10' : '0 0 240 10'}
        preserveAspectRatio="none"
        className="w-full h-full block"
      >
        <defs>
          <linearGradient id={`snow-grad-${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(248, 250, 252, 0.85)" />
            <stop offset="55%" stopColor="rgba(186, 230, 253, 0.28)" />
            <stop offset="100%" stopColor="rgba(186, 230, 253, 0)" />
          </linearGradient>
        </defs>
        {variant === 'wide' ? (
          <path
            d="M0,1 C35,1 55,6 105,4 C150,2 185,7 240,5 C295,3 345,7 400,1 L400,0 L0,0 Z"
            fill={`url(#snow-grad-${variant})`}
          />
        ) : (
          <path
            d="M0,1 C28,1 52,6 92,4 C132,2 168,7 240,1 L240,0 L0,0 Z"
            fill={`url(#snow-grad-${variant})`}
          />
        )}
      </svg>
    </div>
  );
};

/**
 * Layered minimalist alpine snow horizon terrain anchoring the bottom of the page
 */
export const WinterHorizon: React.FC = () => {
  return (
    <div
      className="relative z-10 w-full overflow-hidden pointer-events-none select-none -mb-px"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="w-full h-[64px] sm:h-[96px] block"
      >
        <defs>
          <linearGradient id="dune-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(30, 48, 80, 0.55)" />
            <stop offset="100%" stopColor="rgba(11, 19, 36, 0.9)" />
          </linearGradient>
          <linearGradient id="dune-near" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(18, 30, 54, 0.92)" />
            <stop offset="100%" stopColor="#09101f" />
          </linearGradient>
        </defs>

        {/* Distant snow ridge */}
        <path
          d="M0,68 C220,24 410,92 690,46 C950,6 1180,82 1440,34 L1440,120 L0,120 Z"
          fill="url(#dune-far)"
        />
        <path
          d="M0,68 C220,24 410,92 690,46 C950,6 1180,82 1440,34"
          fill="none"
          stroke="rgba(186, 230, 253, 0.16)"
          strokeWidth="1.2"
        />

        {/* Foreground moonlit snowbank */}
        <path
          d="M0,92 C280,52 520,108 820,66 C1060,34 1270,84 1440,64 L1440,120 L0,120 Z"
          fill="url(#dune-near)"
        />
        <path
          d="M0,92 C280,52 520,108 820,66 C1060,34 1270,84 1440,64"
          fill="none"
          stroke="rgba(224, 242, 254, 0.24)"
          strokeWidth="1.4"
        />
      </svg>
    </div>
  );
};
