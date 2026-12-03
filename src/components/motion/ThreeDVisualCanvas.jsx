import React, { useEffect, useRef, useState } from 'react';
import DynamicIcon from '../DynamicIcon';
import { getMotionThemeColors } from '../../theme/motionPresets';

/**
 * Premium 3D Visual Canvas Component
 * Provides selective 3D visuals (Neural Net, Interconnected Nodes, Floating Database, Data Streams).
 * Includes automatic high-resolution 2D SVG fallback during export or when WebGL is unavailable.
 */
export default function ThreeDVisualCanvas({
  visualType = '3d_neural',
  colors,
  motionConfig = {},
  isExporting = false
}) {
  const containerRef = useRef(null);
  const [webglSupported, setWebglSupported] = useState(true);
  const themeColors = getMotionThemeColors(colors);

  useEffect(() => {
    // Quick WebGL check
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch (e) {
      setWebglSupported(false);
    }
  }, []);

  // During export or when WebGL is unsupported, render crisp, theme-aware 2D SVG visual composition
  if (isExporting || !webglSupported) {
    return <Fallback3DGraphic visualType={visualType} colors={colors} themeColors={themeColors} />;
  }

  return (
    <div
      ref={containerRef}
      className="three-d-canvas-container"
      style={{
        width: '100%',
        height: '360px',
        position: 'relative',
        borderRadius: '24px',
        backgroundColor: colors?.isDark ? 'rgba(255,255,255,0.04)' : 'rgba(36,26,23,0.03)',
        border: `1.5px solid ${colors?.divider || 'rgba(0,0,0,0.1)'}`,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: '0 12px 32px rgba(0,0,0,0.06)',
        margin: '12px 0'
      }}
    >
      {/* Dynamic 3D Scene View */}
      <Interactive3DScene visualType={visualType} colors={colors} themeColors={themeColors} />

      {/* 3D Visual Label Overlay */}
      <div
        style={{
          position: 'absolute',
          bottom: '16px',
          left: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 14px',
          borderRadius: '100px',
          backgroundColor: colors?.isDark ? 'rgba(0,0,0,0.4)' : 'rgba(255,255,255,0.85)',
          backdropFilter: 'blur(8px)',
          border: `1px solid ${colors?.divider || 'rgba(0,0,0,0.1)'}`,
          zIndex: 3
        }}
      >
        <DynamicIcon name="Sparkles" size={14} color={themeColors.accent} />
        <span style={{ fontSize: '12px', fontWeight: '800', color: colors?.primaryText, letterSpacing: '0.05em' }}>
          3D {visualType.replace('3d_', '').toUpperCase()} SYSTEM
        </span>
      </div>
    </div>
  );
}

/**
 * High-Resolution 2D Fallback Graphic for PDF/PNG Export & Non-WebGL environments
 */
function Fallback3DGraphic({ visualType, colors, themeColors }) {
  const isDark = colors?.isDark;
  const strokeColor = themeColors.particle;
  const glowColor = themeColors.glow;

  return (
    <div
      style={{
        width: '100%',
        height: '340px',
        position: 'relative',
        borderRadius: '24px',
        backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(36,26,23,0.03)',
        border: `1.5px solid ${colors?.divider || 'rgba(0,0,0,0.1)'}`,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        margin: '12px 0'
      }}
    >
      <svg viewBox="0 0 600 340" style={{ width: '100%', height: '100%' }}>
        {/* Background Network Grid Lines */}
        <line x1="100" y1="170" x2="300" y2="80" stroke={strokeColor} strokeWidth="1.5" opacity="0.4" />
        <line x1="100" y1="170" x2="300" y2="260" stroke={strokeColor} strokeWidth="1.5" opacity="0.4" />
        <line x1="300" y1="80" x2="500" y2="170" stroke={strokeColor} strokeWidth="1.5" opacity="0.4" />
        <line x1="300" y1="260" x2="500" y2="170" stroke={strokeColor} strokeWidth="1.5" opacity="0.4" />
        <line x1="300" y1="80" x2="300" y2="260" stroke={strokeColor} strokeWidth="1.5" opacity="0.3" strokeDasharray="4 4" />

        {/* Orbit Rings */}
        <ellipse cx="300" cy="170" rx="180" ry="60" fill="none" stroke={strokeColor} strokeWidth="1" opacity="0.3" strokeDasharray="6 6" />

        {/* Central Hub Node */}
        <circle cx="300" cy="170" r="44" fill={colors?.highlight || '#4D0710'} opacity="0.9" />
        <circle cx="300" cy="170" r="58" fill="none" stroke={colors?.highlight || '#4D0710'} strokeWidth="2" opacity="0.4" />

        {/* Peripheral Nodes */}
        <circle cx="100" cy="170" r="24" fill={strokeColor} opacity="0.8" />
        <circle cx="300" cy="80" r="28" fill={strokeColor} opacity="0.85" />
        <circle cx="300" cy="260" r="28" fill={strokeColor} opacity="0.85" />
        <circle cx="500" cy="170" r="24" fill={strokeColor} opacity="0.8" />

        {/* Node Glowing Aura Points */}
        <circle cx="300" cy="170" r="7" fill="#FFFFFF" />
        <circle cx="100" cy="170" r="5" fill="#FFFFFF" />
        <circle cx="300" cy="80" r="5" fill="#FFFFFF" />
        <circle cx="300" cy="260" r="5" fill="#FFFFFF" />
        <circle cx="500" cy="170" r="5" fill="#FFFFFF" />
      </svg>

      <div
        style={{
          position: 'absolute',
          top: '20px',
          left: '24px',
          fontSize: '13px',
          fontWeight: '800',
          textTransform: 'uppercase',
          letterSpacing: '0.12em',
          color: colors?.headline
        }}
      >
        3D {visualType.replace('3d_', '').toUpperCase()} PREVIEW
      </div>
    </div>
  );
}

/**
 * Animated Canvas Scene Renderer using HTML5 Canvas & 3D Isometric Math
 */
function Interactive3DScene({ visualType, colors, themeColors }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let angle = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      angle += 0.018;

      const cx = canvas.width / 2;
      const cy = canvas.height / 2;

      // Visual selection based on visualType
      if (visualType === '3d_neural') {
        // Neural network style
        const nodeCount = 6;
        const points = [];
        for (let i = 0; i < nodeCount; i++) {
          const a = angle + (i * Math.PI * 2) / nodeCount;
          const rx = Math.cos(a) * 130;
          const ry = Math.sin(a) * 50;
          const rz = Math.sin(a) * 30;
          const x = cx + rx;
          const y = cy + ry - rz * 0.3;
          const size = Math.max(10, 16 + rz * 0.1);
          points.push({ x, y, size });
        }
        // nodes
        points.forEach(p => {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
          ctx.fillStyle = themeColors.particle;
          ctx.fill();
        });
        // connections
        ctx.strokeStyle = themeColors.particle;
        ctx.lineWidth = 1;
        points.forEach((p, i) => {
          const next = points[(i + 1) % points.length];
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(next.x, next.y);
          ctx.stroke();
        });
        // central hub
        ctx.beginPath();
        ctx.arc(cx, cy, 28, 0, Math.PI * 2);
        ctx.fillStyle = colors?.highlight || '#4D0710';
        ctx.fill();
      } else if (visualType === '3d_nodes') {
        // Grid of nodes
        const rows = 3, cols = 4;
        const spacingX = 80, spacingY = 70;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const offset = Math.sin(angle + r + c) * 5;
            const x = cx - ((cols - 1) * spacingX) / 2 + c * spacingX + offset;
            const y = cy - ((rows - 1) * spacingY) / 2 + r * spacingY + offset;
            const size = 22 + Math.sin(angle + r * c) * 4;
            ctx.beginPath();
            ctx.arc(x, y, size / 2, 0, Math.PI * 2);
            ctx.fillStyle = themeColors.particle;
            ctx.fill();
          }
        }
      } else if (visualType === '3d_database') {
        // Stacked cylinders representing database layers
        const layers = 4;
        for (let i = 0; i < layers; i++) {
          const y = cy + i * 30;
          const width = 140 - i * 15;
          const height = 30;
          ctx.beginPath();
          ctx.ellipse(cx, y, width / 2, height / 2, 0, 0, Math.PI * 2);
          ctx.fillStyle = themeColors.particle;
          ctx.fill();
        }
      } else if (visualType === '3d_streams') {
        // Flowing sine wave streams
        const lineCount = 5;
        for (let i = 0; i < lineCount; i++) {
          ctx.beginPath();
          const amplitude = 12 + i * 4;
          const freq = 0.02;
          for (let x = 0; x <= canvas.width; x += 8) {
            const y = cy + Math.sin((x * freq) + angle + i) * amplitude;
            if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = themeColors.particle;
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      } else {
        // fallback generic orbit (original)
        ctx.beginPath();
        ctx.ellipse(cx, cy, 140, 50, Math.sin(angle * 0.5) * 0.2, 0, Math.PI * 2);
        ctx.strokeStyle = colors?.isDark ? 'rgba(255,255,255,0.25)' : 'rgba(36,26,23,0.15)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([6, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
        // Center hub
        ctx.beginPath();
        ctx.arc(cx, cy, 32, 0, Math.PI * 2);
        ctx.fillStyle = colors?.highlight || '#4D0710';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = colors?.isDark ? '#FFFFFF' : '#241A17';
        ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, [visualType, colors, themeColors]);

  return <canvas ref={canvasRef} width={640} height={360} style={{ width: '100%', height: '100%' }} />;
}
