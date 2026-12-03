import React from 'react';
import { getMotionThemeColors, MOTION_SPEEDS } from '../../theme/motionPresets';

/**
 * Animated SVG Data Particle Engine
 * Draws traveling particles (dot, line, packet, pulse, dash) along SVG path connections.
 */
export default function DataFlowParticles({
  pathD,
  x1,
  y1,
  x2,
  y2,
  colors,
  styleKey = 'dot',
  speedKey = 'normal',
  isExporting = false,
  delay = 0,
  packetLabel = 'DATA'
}) {
  const themeColors = getMotionThemeColors(colors);
  const speedConfig = MOTION_SPEEDS[speedKey] || MOTION_SPEEDS.normal;
  const durSec = `${speedConfig.particleDuration}s`;
  const beginSec = `${delay}s`;

  const pathDefinition = pathD || (x1 !== undefined && y1 !== undefined && x2 !== undefined && y2 !== undefined ? `M ${x1} ${y1} L ${x2} ${y2}` : null);

  if (!pathDefinition) return null;

  // During export: render static particle snapshot at 70% progress along the line
  if (isExporting) {
    if (x1 !== undefined && y1 !== undefined && x2 !== undefined && y2 !== undefined) {
      const px = x1 + (x2 - x1) * 0.7;
      const py = y1 + (y2 - y1) * 0.7;
      return (
        <g className="data-particle-export">
          <circle cx={px} cy={py} r="4" fill={themeColors.particle} />
          <circle cx={px} cy={py} r="8" fill={themeColors.glow} opacity="0.6" />
        </g>
      );
    }
    return null;
  }

  // 1. Short Traveling Beam / Line (Uses animateMotion for guaranteed movement)
  if (styleKey === 'line') {
    return (
      <g className="data-particle-group">
        <g>
          <rect x="-12" y="-1.5" width="24" height="3" rx="1.5" fill={themeColors.particle} opacity="0.8" />
          <animateMotion
            path={pathDefinition}
            dur={durSec}
            begin={beginSec}
            repeatCount="indefinite"
            rotate="auto"
          />
        </g>
      </g>
    );
  }

  // 2. Moving Dash Stream (Uses animateMotion of multiple dots/dashes)
  if (styleKey === 'dash') {
    return (
      <g className="data-particle-group">
        <g>
          <circle cx="-8" cy="0" r="2" fill={themeColors.particle} opacity="0.3" />
          <circle cx="0" cy="0" r="2" fill={themeColors.particle} opacity="0.6" />
          <circle cx="8" cy="0" r="2" fill={themeColors.particle} opacity="0.9" />
          <animateMotion
            path={pathDefinition}
            dur={durSec}
            begin={beginSec}
            repeatCount="indefinite"
            rotate="auto"
          />
        </g>
      </g>
    );
  }

  // 3. Sleek Data Packet Badge (Replaces the ugly one)
  if (styleKey === 'packet') {
    return (
      <g className="data-particle-group">
        <g>
          <rect
            x="-12"
            y="-6"
            width="24"
            height="12"
            rx="6"
            fill={themeColors.particle}
            opacity="0.9"
            boxShadow="0 2px 10px rgba(0,0,0,0.5)"
          />
          <circle cx="-4" cy="0" r="2" fill="#fff" opacity="0.9" />
          <circle cx="4" cy="0" r="2" fill="#fff" opacity="0.9" />
          <animateMotion
            path={pathDefinition}
            dur={durSec}
            begin={beginSec}
            repeatCount="indefinite"
            rotate="auto"
          />
        </g>
      </g>
    );
  }

  // 4. Pulsing Ring Moving Along Path
  if (styleKey === 'pulse') {
    return (
      <g className="data-particle-group">
        <g>
          <circle r="6" fill="none" stroke={themeColors.particle} strokeWidth="2" opacity="0.6">
            <animate attributeName="r" values="3;7;3" dur="1.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0.2;0.8" dur="1.5s" repeatCount="indefinite" />
          </circle>
          <circle r="3" fill={themeColors.particle} opacity="0.9" />
          <animateMotion
            path={pathDefinition}
            dur={durSec}
            begin={beginSec}
            repeatCount="indefinite"
            rotate="auto"
          />
        </g>
      </g>
    );
  }

  // 5. Default Glowing Particle Dot
  return (
    <g className="data-particle-group">
      <g>
        <circle r="8" fill={themeColors.particle} opacity="0.3">
          <animate attributeName="opacity" values="0.2;0.6;0.2" dur="1s" repeatCount="indefinite" />
        </circle>
        <circle r="3.5" fill={themeColors.particle} opacity="1" />
        <animateMotion
          path={pathDefinition}
          dur={durSec}
          begin={beginSec}
          repeatCount="indefinite"
          rotate="auto"
        />
      </g>
    </g>
  );
}
