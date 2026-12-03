import React, { useEffect, useState } from 'react';
import DynamicIcon from '../DynamicIcon';
import DataFlowParticles from './DataFlowParticles';
import { getMotionThemeColors, MOTION_SPEEDS } from '../../theme/motionPresets';

/**
 * Premium Technical Visual Compositions Component
 * Each visualType has a distinct structural layout, not just the same vertical list.
 */
export const TECHNICAL_LAYOUT_NODES = {
  ai_automation: [
    { label: 'Inbound Lead', icon: 'User', type: 'input', badge: 'TRIGGER' },
    { label: 'WhatsApp', icon: 'MessageSquare', type: 'channel', badge: 'INGEST' },
    { label: 'n8n Workflow', icon: 'Workflow', type: 'orchestrator', badge: 'ROUTER' },
    { label: 'AI Agent\n(Claude / GPT)', icon: 'Sparkles', type: 'ai', badge: 'PROCESSING' },
    { label: 'CRM & Ops\n(Odoo / HubSpot)', icon: 'Layers', type: 'output', badge: 'ACTION' }
  ],
  rag_system: [
    { label: 'Documents', icon: 'FileText', type: 'input' },
    { label: 'Chunking', icon: 'Scissors', type: 'process' },
    { label: 'Embeddings', icon: 'Binary', type: 'process' },
    { label: 'Vector DB', icon: 'Database', type: 'ai' },
    { label: 'LLM Agent', icon: 'Sparkles', type: 'ai' },
    { label: 'Verified Answer', icon: 'CheckCircle2', type: 'output' }
  ],
  lead_automation: [
    { label: 'Lead Entry', icon: 'Users', type: 'input' },
    { label: 'Qualification', icon: 'Filter', type: 'process' },
    { label: 'AI Scoring', icon: 'TrendingUp', type: 'ai' },
    { label: 'Smart Routing', icon: 'Share2', type: 'orchestrator' },
    { label: 'Conversion', icon: 'CheckCircle2', type: 'output' }
  ],
  api_architecture: [
    { label: 'Client App', icon: 'Smartphone', type: 'input' },
    { label: 'API Gateway', icon: 'Globe', type: 'orchestrator' },
    { label: 'AI Inference', icon: 'Sparkles', type: 'ai' },
    { label: 'Database', icon: 'Database', type: 'process' },
    { label: 'Enterprise CRM', icon: 'Layers', type: 'output' }
  ],
  automation_loop: [
    { label: 'Trigger Event', icon: 'Zap', type: 'input' },
    { label: 'Data Processing', icon: 'Cpu', type: 'process' },
    { label: 'AI Decision', icon: 'Brain', type: 'ai' },
    { label: 'Action Execution', icon: 'Send', type: 'process' },
    { label: 'Feedback & Audit', icon: 'RotateCcw', type: 'output' }
  ]
};

// ──────────────────────────────────────────────
// Horizontal Pipeline Layout (RAG / API / Loop)
// ──────────────────────────────────────────────
function HorizontalPipelineLayout({ nodes, colors, isEnabled, speedConfig, particleStyle, globalScale, motionConfig, isExporting }) {
  const themeColors = getMotionThemeColors(colors);
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0px',
      width: '100%',
    }}>
      {nodes.map((node, idx) => {
        const isAI = node.isHighlighted || node.type === 'ai';
        const isLast = idx === nodes.length - 1;
        const delay = isEnabled ? idx * speedConfig.stagger : 0;
        const iconSize = Math.round(22 * globalScale);
        const circlePx = Math.round(42 * globalScale);

        let bg = colors?.isDark ? 'rgba(255,255,255,0.07)' : 'rgba(36,26,23,0.05)';
        let border = `1.5px solid ${colors?.divider || 'rgba(0,0,0,0.08)'}`;
        if (isAI) {
          bg = colors?.isDark ? 'rgba(255,255,255,0.13)' : 'rgba(77,7,16,0.07)';
          border = `2px solid ${colors?.highlight || '#4D0710'}`;
        }

        const animStyle = isEnabled ? {
          animation: `techNodeFadeIn ${speedConfig.duration * 0.5}s cubic-bezier(0.16,1,0.3,1) ${delay}s both`
        } : {};

        return (
          <React.Fragment key={idx}>
            {/* Node card — icon on top, label below */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 10px',
              borderRadius: '14px',
              background: bg,
              border,
              minWidth: '80px',
              maxWidth: '100px',
              boxShadow: isAI ? '0 8px 20px rgba(0,0,0,0.1)' : '0 3px 10px rgba(0,0,0,0.04)',
              position: 'relative',
              ...animStyle
            }}>
              {/* Pulsing aura for AI */}
              {isAI && isEnabled && (
                <div style={{
                  position: 'absolute', inset: '-5px', borderRadius: '18px',
                  border: `2px solid ${colors?.highlight || '#4D0710'}`,
                  opacity: 0.5, animation: 'techAuraPulse 2.2s ease-in-out infinite'
                }} />
              )}
              <div style={{
                width: circlePx, height: circlePx, borderRadius: '50%',
                backgroundColor: isAI ? (colors?.highlight || '#4D0710') : (colors?.isDark ? 'rgba(255,255,255,0.12)' : 'rgba(36,26,23,0.08)'),
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                <DynamicIcon name={node.icon || 'Zap'} size={iconSize}
                  color={isAI ? (colors?.isDark ? '#4D0710' : '#FFFFFF') : colors?.icon} />
              </div>
              <span style={{
                fontSize: `${16 * globalScale}px`, fontWeight: '800', color: colors?.primaryText,
                textAlign: 'center', whiteSpace: 'pre-line', lineHeight: '1.2'
              }}>{node.label}</span>
              {node.badge && (
                <span style={{
                  fontSize: `${11 * globalScale}px`, fontWeight: '900', letterSpacing: '0.08em',
                  padding: '3px 8px', borderRadius: '100px',
                  background: isAI ? (colors?.highlight || '#4D0710') : (colors?.isDark ? 'rgba(255,255,255,0.12)' : 'rgba(36,26,23,0.08)'),
                  color: isAI ? '#fff' : (colors?.smallLabel),
                  textTransform: 'uppercase'
                }}>{node.badge}</span>
              )}
            </div>

            {/* Arrow connector with particle */}
            {!isLast && (
              <div style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                <svg width="44" height="40" viewBox="0 0 44 40" style={{ overflow: 'visible' }}>
                  <defs>
                    <marker id={`arrow-h-${idx}`} viewBox="0 0 10 10" refX="5" refY="5"
                      markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill={colors?.headline || '#241A17'} opacity="0.7" />
                    </marker>
                  </defs>
                  <line x1="4" y1="20" x2="38" y2="20"
                    stroke={colors?.headline || '#241A17'}
                    strokeWidth="1.8"
                    markerEnd={`url(#arrow-h-${idx})`}
                    opacity="0.45"
                    style={isEnabled ? {
                      strokeDasharray: '38',
                      animation: `techDrawLineHorizontal ${speedConfig.duration * 0.5}s ease ${delay + 0.15}s both`
                    } : {}} />
                  {!isExporting && (
                    <DataFlowParticles
                      x1={4} y1={20} x2={38} y2={20}
                      colors={colors}
                      styleKey={particleStyle}
                      speedKey={motionConfig.speed || 'normal'}
                      isExporting={isExporting}
                      delay={delay + 0.25}
                      packetLabel={node.label.substring(0, 3).toUpperCase()}
                    />
                  )}
                </svg>
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

// ──────────────────────────────────────────────
// Circular Loop Layout (Automation Loop)
// ──────────────────────────────────────────────
function CircularLoopLayout({ nodes, colors, isEnabled, speedConfig, globalScale, isExporting }) {
  const count = nodes.length;
  const radius = 130 * globalScale;
  const cx = 200, cy = 200;
  const svgSize = 400;
  const iconSize = Math.round(20 * globalScale);
  const nodePx = Math.round(56 * globalScale);

  return (
    <div style={{ position: 'relative', width: svgSize, height: svgSize, margin: '0 auto', flexShrink: 0 }}>
      <svg width={svgSize} height={svgSize} viewBox={`0 0 ${svgSize} ${svgSize}`} style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <marker id="loop-arrow" viewBox="0 0 10 10" refX="8" refY="5"
            markerWidth="5" markerHeight="5" orient="auto">
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill={colors?.headline || '#241A17'} opacity="0.6" />
          </marker>
        </defs>
        {/* Dashed circular path */}
        <circle
          cx={cx} cy={cy} r={radius}
          fill="none"
          stroke={colors?.divider || 'rgba(36,26,23,0.15)'}
          strokeWidth="2"
          strokeDasharray="8 6"
        />
        {/* Animated arc segments between nodes */}
        {nodes.map((node, idx) => {
          const startAngle = (idx / count) * 2 * Math.PI - Math.PI / 2;
          const endAngle = ((idx + 0.7) / count) * 2 * Math.PI - Math.PI / 2;
          const x1 = cx + radius * Math.cos(startAngle);
          const y1 = cy + radius * Math.sin(startAngle);
          const x2 = cx + radius * Math.cos(endAngle);
          const y2 = cy + radius * Math.sin(endAngle);
          const delay = isEnabled ? idx * speedConfig.stagger : 0;
          return (
            <line key={idx}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={colors?.highlight || '#4D0710'}
              strokeWidth="2"
              markerEnd="url(#loop-arrow)"
              opacity="0.45"
              style={isEnabled ? {
                strokeDasharray: '80',
                animation: `techDrawLine ${speedConfig.duration * 0.6}s ease ${delay}s both`
              } : {}}
            />
          );
        })}
      </svg>

      {/* Node circles positioned radially */}
      {nodes.map((node, idx) => {
        const angle = (idx / count) * 2 * Math.PI - Math.PI / 2;
        const x = cx + radius * Math.cos(angle);
        const y = cy + radius * Math.sin(angle);
        const isAI = node.isHighlighted || node.type === 'ai';
        const delay = isEnabled ? idx * speedConfig.stagger : 0;

        return (
          <div key={idx} style={{
            position: 'absolute',
            left: x - nodePx / 2,
            top: y - nodePx / 2,
            width: nodePx,
            height: nodePx,
            borderRadius: '50%',
            background: isAI ? (colors?.highlight || '#4D0710') : (colors?.isDark ? 'rgba(255,255,255,0.12)' : 'rgba(36,26,23,0.08)'),
            border: `2px solid ${isAI ? (colors?.highlight || '#4D0710') : (colors?.divider || 'rgba(0,0,0,0.1)')}`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: isAI ? '0 8px 20px rgba(0,0,0,0.12)' : '0 4px 12px rgba(0,0,0,0.06)',
            animation: isEnabled ? `techNodeFadeIn ${speedConfig.duration * 0.6}s cubic-bezier(0.16,1,0.3,1) ${delay}s both` : 'none'
          }}>
            <DynamicIcon name={node.icon || 'Zap'} size={iconSize}
              color={isAI ? '#fff' : colors?.icon} />
            {isAI && isEnabled && (
              <div style={{
                position: 'absolute', inset: '-5px', borderRadius: '50%',
                border: `2px solid ${colors?.highlight || '#4D0710'}`,
                opacity: 0.5, animation: 'techAuraPulse 2s ease-in-out infinite'
              }} />
            )}
          </div>
        );
      })}

      {/* Labels outside the circle */}
      {nodes.map((node, idx) => {
        const angle = (idx / count) * 2 * Math.PI - Math.PI / 2;
        const labelRadius = radius + nodePx * 0.85;
        const x = cx + labelRadius * Math.cos(angle);
        const y = cy + labelRadius * Math.sin(angle);
        const isLeft = Math.cos(angle) < -0.2;
        const isRight = Math.cos(angle) > 0.2;
        const textAlign = isLeft ? 'right' : isRight ? 'left' : 'center';
        const maxW = 90;
        const delay = isEnabled ? idx * speedConfig.stagger + 0.15 : 0;

        return (
          <div key={idx} style={{
            position: 'absolute',
            left: x - maxW / 2,
            top: y - 24,
            width: maxW,
            textAlign,
            animation: isEnabled ? `techNodeFadeIn ${speedConfig.duration * 0.5}s ease ${delay}s both` : 'none'
          }}>
            <span style={{
              fontSize: '13px', fontWeight: '800',
              color: colors?.primaryText, whiteSpace: 'pre-line', lineHeight: '1.2'
            }}>{node.label}</span>
          </div>
        );
      })}

      {/* Center label */}
      <div style={{
        position: 'absolute', left: cx - 50, top: cy - 18, width: 100,
        textAlign: 'center'
      }}>
        <span style={{ fontSize: '11px', fontWeight: '900', letterSpacing: '0.08em',
          color: colors?.highlight, textTransform: 'uppercase', opacity: 0.8 }}>
          Continuous{'\n'}Loop
        </span>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────
// Standard Vertical Pipeline (AI Automation / Lead)
// ──────────────────────────────────────────────
function VerticalPipelineLayout({ nodes, colors, isEnabled, speedConfig, particleStyle, globalScale, motionConfig, isExporting, preset }) {
  const nodeCount = nodes.length;
  const fontSize = nodeCount >= 6 ? '19px' : '22px';
  const iconSize = Math.round(24 * globalScale);
  const circlePx = Math.round(44 * globalScale);

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      gap: '6px', width: '100%', maxWidth: nodeCount >= 6 ? '640px' : '560px', margin: '0 auto'
    }}>
      {nodes.map((node, idx) => {
        const isAI = node.isHighlighted || node.type === 'ai';
        const isLast = idx === nodeCount - 1;
        const delay = isEnabled ? idx * speedConfig.stagger : 0;

        let bg = colors?.isDark ? 'rgba(255,255,255,0.07)' : 'rgba(36,26,23,0.04)';
        let border = `1.5px solid ${colors?.divider || 'rgba(0,0,0,0.08)'}`;
        if (isAI) {
          bg = colors?.isDark ? 'rgba(255,255,255,0.14)' : 'rgba(77,7,16,0.07)';
          border = `2px solid ${colors?.highlight || '#4D0710'}`;
        }

        // Different entry animations depending on preset
        let entryAnimation = `techNodeFadeIn ${speedConfig.duration * 0.6}s cubic-bezier(0.16,1,0.3,1) ${delay}s both`;
        if (preset === 'slide_in') entryAnimation = `techSlideInLeft ${speedConfig.duration * 0.6}s cubic-bezier(0.16,1,0.3,1) ${delay}s both`;
        if (preset === 'scale_in') entryAnimation = `techScaleIn ${speedConfig.duration * 0.5}s cubic-bezier(0.16,1,0.3,1) ${delay}s both`;
        if (preset === 'fade_in') entryAnimation = `techFadeIn ${speedConfig.duration * 0.6}s ease ${delay}s both`;
        if (preset === 'pulse') entryAnimation = `techNodeFadeIn ${speedConfig.duration * 0.6}s cubic-bezier(0.16,1,0.3,1) ${delay}s both`;

        return (
          <React.Fragment key={idx}>
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              gap: '14px', padding: '10px 20px', borderRadius: '16px',
              background: bg, border, width: '100%',
              boxShadow: isAI ? '0 8px 20px rgba(0,0,0,0.08)' : '0 4px 12px rgba(0,0,0,0.03)',
              position: 'relative',
              animation: isEnabled ? entryAnimation : 'none'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{
                  width: circlePx, height: circlePx, borderRadius: '50%',
                  background: isAI ? (colors?.highlight || '#4D0710') : (colors?.isDark ? 'rgba(255,255,255,0.12)' : 'rgba(36,26,23,0.08)'),
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, position: 'relative'
                }}>
                  <DynamicIcon name={node.icon || 'Zap'} size={iconSize}
                    color={isAI ? (colors?.isDark ? '#4D0710' : '#FFFFFF') : colors?.icon} />
                  {isAI && isEnabled && (
                    <div style={{
                      position: 'absolute', inset: '-4px', borderRadius: '50%',
                      border: `2px solid ${colors?.highlight || '#4D0710'}`,
                      opacity: 0.6, animation: 'techAuraPulse 2s ease-in-out infinite'
                    }} />
                  )}
                </div>
                <span style={{
                  fontSize, fontWeight: '800', color: colors?.primaryText,
                  whiteSpace: 'pre-line', lineHeight: '1.2'
                }}>{node.label}</span>
              </div>

              {/* Badge / step number */}
              {node.badge ? (
                <span style={{
                  fontSize: '11px', fontWeight: '900', letterSpacing: '0.1em',
                  padding: '4px 10px', borderRadius: '100px',
                  background: isAI ? (colors?.highlight || '#4D0710') : (colors?.isDark ? 'rgba(255,255,255,0.1)' : 'rgba(36,26,23,0.08)'),
                  color: isAI ? '#fff' : colors?.smallLabel,
                  textTransform: 'uppercase', flexShrink: 0
                }}>{node.badge}</span>
              ) : (
                <span style={{ fontSize: '13px', fontWeight: '800', color: colors?.smallLabel, opacity: 0.5 }}>
                  0{idx + 1}
                </span>
              )}
            </div>

            {/* Connector with particle */}
            {!isLast && (
              <div style={{ width: '100%', height: '32px', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '-2px 0' }}>
                <svg viewBox="0 0 100 32" preserveAspectRatio="none" style={{ width: '100%', height: '32px', overflow: 'visible' }}>
                  <defs>
                    <marker id={`vert-arrow-${idx}`} viewBox="0 0 10 10" refX="5" refY="5"
                      markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill={colors?.headline || '#241A17'} opacity="0.8" />
                    </marker>
                  </defs>
                  <line x1="50%" y1="0" x2="50%" y2="28"
                    stroke={colors?.headline || '#241A17'} strokeWidth="2"
                    markerEnd={`url(#vert-arrow-${idx})`} opacity="0.5"
                    style={isEnabled ? {
                      strokeDasharray: '32',
                      animation: `techDrawLine ${speedConfig.duration * 0.5}s ease ${delay + 0.1}s both`
                    } : {}} />
                  <DataFlowParticles
                    x1={50} y1={0} x2={50} y2={28}
                    colors={colors}
                    styleKey={particleStyle}
                    speedKey={motionConfig.speed || 'normal'}
                    isExporting={isExporting}
                    delay={delay + 0.2}
                    packetLabel={node.label.substring(0, 4).toUpperCase()}
                  />
                </svg>
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────────────────
// Main export — picks the right layout per visualType
// ─────────────────────────────────────────────────────────
export default function DynamicTechnicalDiagram({
  visualType = 'ai_automation',
  slide,
  colors,
  motionConfig = {},
  isExporting = false
}) {
  const isEnabled = motionConfig.enabled !== false && !isExporting;
  const speedConfig = MOTION_SPEEDS[motionConfig.speed || 'normal'] || MOTION_SPEEDS.normal;
  const particleStyle = motionConfig.particleStyle || 'dot';
  const preset = motionConfig.preset || 'pipeline_flow';

  const presetNodes = TECHNICAL_LAYOUT_NODES[visualType];
  const nodes = (slide?.flowNodes && slide.flowNodes.length > 0) ? slide.flowNodes : (presetNodes || TECHNICAL_LAYOUT_NODES.ai_automation);
  const globalScale = ((slide?.globalIconSize || 100) / 100) * 1.2;

  // RAG System → Horizontal cards pipeline
  if (visualType === 'rag_system') {
    return (
      <HorizontalPipelineLayout
        nodes={nodes}
        colors={colors}
        isEnabled={isEnabled}
        speedConfig={speedConfig}
        particleStyle={particleStyle}
        globalScale={globalScale}
        motionConfig={motionConfig}
        isExporting={isExporting}
      />
    );
  }

  // API Architecture → Horizontal pipeline
  if (visualType === 'api_architecture') {
    return (
      <HorizontalPipelineLayout
        nodes={nodes}
        colors={colors}
        isEnabled={isEnabled}
        speedConfig={speedConfig}
        particleStyle={particleStyle}
        globalScale={globalScale}
        motionConfig={motionConfig}
        isExporting={isExporting}
      />
    );
  }

  // Automation Loop → Circular radial layout
  if (visualType === 'automation_loop') {
    return (
      <CircularLoopLayout
        nodes={nodes}
        colors={colors}
        isEnabled={isEnabled}
        speedConfig={speedConfig}
        globalScale={globalScale}
        isExporting={isExporting}
      />
    );
  }

  // AI Automation & Lead Automation → Vertical pipeline (default)
  return (
    <VerticalPipelineLayout
      nodes={nodes}
      colors={colors}
      isEnabled={isEnabled}
      speedConfig={speedConfig}
      particleStyle={particleStyle}
      globalScale={globalScale}
      motionConfig={motionConfig}
      isExporting={isExporting}
      preset={preset}
    />
  );
}
