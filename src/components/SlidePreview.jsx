import React, { forwardRef } from 'react';
import { ArrowRight, Sparkles, XCircle, CheckCircle2, Check, Zap } from 'lucide-react';
import DynamicIcon from './DynamicIcon';
import MermaidDiagram from './MermaidDiagram';
import { getSlideColors } from '../theme/colorSystem';
import DataFlowParticles from './motion/DataFlowParticles';
import DynamicTechnicalDiagram from './motion/DynamicTechnicalDiagram';
import ThreeDVisualCanvas from './motion/ThreeDVisualCanvas';
import './SlidePreview.css';

/**
 * Enhanced Rich Text Renderer supporting:
 * - **bold** => Bold text with highlight accent color
 * - _italic_ or *italic* => Italic text
 * - __underline__ => Underlined text
 * - ==highlight== => Highlight badge with contrasting background
 */
const renderRichText = (text, highlightColor = '#4D0710', bgColor = '#F4E9E2', isDark = false) => {
  if (!text) return { __html: '' };
  let html = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
    
// --- MULTIPLE HIGHLIGHT COLORS ---
  const customColors = {
    purple: '#7868F0',
    cyan: '#4DDDE4',
    orange: '#FF914D',
    coral: '#F96F6F',
    aqua: '#5CE1E6'
  };

  // Add support for [color]text[/color]
  Object.keys(customColors).forEach(colorName => {
    const hex = customColors[colorName];
    // Color text
    const textRegex = new RegExp(`\\[${colorName}\\](.*?)\\[\\/${colorName}\\]`, 'g');
    html = html.replace(textRegex, `<strong style="font-weight: 800; color: ${hex};">$1</strong>`);
    // Color background (highlight)
    const bgRegex = new RegExp(`\\[bg-${colorName}\\](.*?)\\[\\/bg-${colorName}\\]`, 'g');
    html = html.replace(bgRegex, `<span style="background-color: ${hex}; color: ${isDark ? '#F4E9E2' : '#FFFFFF'}; padding: 2px 10px; border-radius: 6px; font-weight: 700; display: inline-block; line-height: 1.2;">$1</span>`);
  });

  // 1. Legacy Highlight pill badge: ==highlight==
  const badgeTextColor = isDark ? '#4D0710' : (highlightColor === '#4D0710' ? '#F4E9E2' : '#241A17');
  html = html.replace(/==(.*?)==/g, `<span style="background-color: ${highlightColor}; color: ${badgeTextColor}; padding: 2px 10px; border-radius: 6px; font-weight: 700; display: inline-block; line-height: 1.2;">$1</span>`);

  // 2. Legacy Bold text: **bold**
  html = html.replace(/\*\*(.*?)\*\*/g, `<strong style="font-weight: 800; color: ${highlightColor};">$1</strong>`);

  // 3. Underline text: __underline__
  html = html.replace(/__(.*?)__/g, `<u style="text-decoration: underline; text-decoration-thickness: 2.5px; text-underline-offset: 4px;">$1</u>`);

  // 4. Italic text: _italic_ or *italic*
  html = html.replace(/\*(.*?)\*/g, '<em style="font-style: italic;">$1</em>');
  html = html.replace(/_(.*?)_/g, '<em style="font-style: italic;">$1</em>');

  // 5. Preserve newlines / Enter key: \n -> <br/>
  html = html.replace(/\n/g, '<br/>');

  return { __html: html };
};

// Reusable sub-component for rendering Flow Diagram Layouts (Vertical, Branched, Mermaid, Horizontal, Technical Compositions, 3D)
const FlowDiagramContent = ({ slide, colors, isExporting = false }) => {
  const flowAlign = slide.flowAlign || 'center';
  const flexAlign = flowAlign === 'left' ? 'flex-start' : (flowAlign === 'right' ? 'flex-end' : 'center');
  const marginVal = flowAlign === 'left' ? '6px auto 6px 0' : (flowAlign === 'right' ? '6px 0 6px auto' : '6px auto');

  const visualType = slide.visualType || slide.motion?.visualType || 'standard';

  // 1. Render 3D Visual Canvas (Selective R3F / Three.js Visuals)
    if (visualType.startsWith('3d_')) {
      return (
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
        <ThreeDVisualCanvas
          visualType={visualType}
          colors={colors}
          motionConfig={slide.motion || {}}
          isExporting={isExporting}
        />
      </div>
    );
  }

  // 2. Render Technical Visual Compositions (AI Automation, RAG, Lead Automation, API Architecture, Loop)
  if (['ai_automation', 'rag_system', 'lead_automation', 'api_architecture', 'automation_loop'].includes(visualType)) {
    return (
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <DynamicTechnicalDiagram
          visualType={visualType}
          slide={slide}
          colors={colors}
          motionConfig={slide.motion || {}}
          isExporting={isExporting}
        />
      </div>
    );
  }

  const isMotion = !isExporting;
  const globalScale = (slide.globalIconSize || 100) / 100;

  // ─────────────────────────────────────────────
  // 3. VERTICAL FLOW — nodes stacked top to bottom
  // ─────────────────────────────────────────────
  if (slide.flowLayout === 'vertical') {
    const nodes = slide.flowNodes || [
      { label: 'WhatsApp', icon: 'MessageSquare' },
      { label: 'n8n', icon: 'Workflow' },
      { label: 'Database\n(Supabase)', icon: 'Database' },
      { label: 'CRM\n(Odoo)', icon: 'Layers' }
    ];
    const count = nodes.length;

    const fontSize = count >= 6 ? '19px' : (count >= 5 ? '21px' : '23px');
    const gapSize = count >= 6 ? '4px' : (count >= 5 ? '6px' : '8px');
    const globalScale = (slide.globalIconSize || 100) / 100;
    const baseIconSize = count >= 6 ? 18 : (count >= 5 ? 20 : 22);
    const baseCirclePx = count >= 6 ? 34 : (count >= 5 ? 38 : 44);

    const isMotionEnabled = slide.motion?.enabled !== false && !isExporting;

    return (
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: flexAlign, 
        gap: gapSize, 
        width: '100%', 
        maxWidth: '640px', 
        margin: marginVal 
      }}>
        {nodes.map((node, idx, arr) => {
          if (!node) node = {};
          const nodeIconSize = Math.round((node.iconSize || baseIconSize) * globalScale);
          const nodeCirclePx = Math.round(baseCirclePx * (nodeIconSize / baseIconSize));
          const isAI = node.label?.toLowerCase().includes('ai') || node.icon === 'Sparkles';

          return (
            <React.Fragment key={idx}>
              <div 
                className={`flow-node-item ${isMotionEnabled ? 'motion-slide-in' : ''}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '8px 18px',
                  borderRadius: '100px',
                  backgroundColor: isAI ? (colors.isDark ? 'rgba(255,255,255,0.14)' : 'rgba(77, 7, 16, 0.08)') : (colors.isDark ? 'rgba(255,255,255,0.08)' : 'rgba(36,26,23,0.04)'),
                  border: `1.5px solid ${isAI ? colors.highlight : colors.divider}`,
                  width: 'fit-content',
                  maxWidth: '100%',
                  boxShadow: isAI ? '0 6px 16px rgba(0,0,0,0.08)' : '0 4px 12px rgba(0,0,0,0.04)',
                  animationDelay: isMotionEnabled ? `${idx * 0.18}s` : '0s'
                }}
              >
                <div style={{
                  width: `${nodeCirclePx}px`,
                  height: `${nodeCirclePx}px`,
                  borderRadius: '50%',
                  backgroundColor: isAI ? colors.highlight : (colors.isDark ? 'rgba(255,255,255,0.12)' : 'rgba(36,26,23,0.08)'),
                  color: isAI ? colors.background : colors.icon,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  flexShrink: 0
                }}>
                  {node.imageUrl ? (
                    node.imageUrl.trim().startsWith('<svg') ? (
                      <div style={{ width: nodeIconSize * 1.2, height: nodeIconSize * 1.2 }} dangerouslySetInnerHTML={{ __html: node.imageUrl }} />
                    ) : (
                      <img src={node.imageUrl} alt={node.label} style={{ width: '80%', height: '80%', objectFit: 'contain', borderRadius: '50%' }} />
                    )
                  ) : (
                    <DynamicIcon name={node.icon || 'Zap'} size={nodeIconSize} color={isAI ? colors.background : colors.icon} />
                  )}
                </div>
                <span style={{ fontSize: fontSize, fontWeight: '700', color: colors.primaryText, whiteSpace: 'pre-line', lineHeight: '1.2' }}>
                  {node.label}
                </span>
              </div>

              {idx < arr.length - 1 && (
                <div style={{ width: '100%', maxWidth: '240px', height: '24px', position: 'relative', margin: '-2px 0' }}>
                  <svg viewBox="0 0 100 24" preserveAspectRatio="none" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                    <line x1="50" y1="0" x2="50" y2="20" stroke={colors.headline} strokeWidth="1.5" opacity="0.6" />
                    <polygon points="46,18 50,24 54,18" fill={colors.headline} opacity="0.8" />
                    <DataFlowParticles
                      x1={50}
                      y1={0}
                      x2={50}
                      y2={20}
                      colors={colors}
                      styleKey={slide.motion?.particleStyle || 'dot'}
                      speedKey={slide.motion?.speed || 'normal'}
                      isExporting={isExporting}
                      delay={idx * 0.2}
                    />
                  </svg>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    );
  } else if (slide.flowLayout === 'branched') {
    const defaultFlowStages = [
      { title: 'Trigger', nodes: [{ label: 'WhatsApp', icon: 'MessageSquare' }] },
      { title: 'Orchestrator', nodes: [{ label: 'n8n Automation', icon: 'Workflow' }] },
      { title: 'Branches', nodes: [
        { label: 'CRM (Odoo)', icon: 'Layers' },
        { label: 'ERP System', icon: 'Database' },
        { label: 'Supabase DB', icon: 'Server' }
      ] },
      { title: 'Destination', nodes: [{ label: 'Human Sales Team', icon: 'Users' }] }
    ];

    let stages = slide.flowStages;
    if (!stages) {
      if (slide.branchData) {
        stages = [];
        if (slide.branchData.topNode) stages.push({ title: 'Input', nodes: [slide.branchData.topNode] });
        if (slide.branchData.middleNode) stages.push({ title: 'Engine', nodes: [slide.branchData.middleNode] });
        if (slide.branchData.subBranches) stages.push({ title: 'Branches', nodes: slide.branchData.subBranches });
        if (slide.branchData.bottomNode) stages.push({ title: 'Target', nodes: [slide.branchData.bottomNode] });
      } else {
        stages = defaultFlowStages;
      }
    }

    const globalScale = (slide.globalIconSize || 100) / 100;
    const isMotionEnabled = slide.motion?.enabled !== false && !isExporting;

    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: flexAlign, gap: '6px', width: '100%', maxWidth: '840px', margin: marginVal }}>
        {stages.map((stage, stIdx) => {
          const nodes = stage.nodes || [];
          const isSingleNode = nodes.length === 1;
          const isFirst = stIdx === 0;
          const isLast = stIdx === stages.length - 1;
          const nextStage = stages[stIdx + 1];

          return (
            <React.Fragment key={stIdx}>
              <div style={{
                display: 'flex',
                gap: '10px',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
                flexWrap: 'wrap'
              }}>
                {nodes.map((node, nIdx) => {
                  if (!node) node = {};
                  const isPill = (isFirst || isLast) && isSingleNode;
                  const baseIconSize = 20;
                  const nodeIconSize = Math.round((node.iconSize || baseIconSize) * globalScale);
                  const baseCirclePx = isPill ? 36 : 40;
                  const nodeCirclePx = Math.round(baseCirclePx * (nodeIconSize / baseIconSize));

                  return (
                    <div
                      key={nIdx}
                      className={isMotionEnabled ? 'motion-slide-in' : ''}
                      style={{
                        flex: isSingleNode ? '0 1 auto' : '1 1 140px',
                        padding: isPill ? '10px 24px' : '12px 14px',
                        borderRadius: isPill ? '100px' : '16px',
                        backgroundColor: isPill
                          ? (isLast ? colors.highlight : colors.headline)
                          : (colors.isDark ? 'rgba(255,255,255,0.08)' : 'rgba(36,26,23,0.04)'),
                        color: isPill ? colors.background : colors.primaryText,
                        border: isPill ? 'none' : `2px solid ${colors.divider}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px',
                        boxShadow: isPill ? '0 6px 16px rgba(0,0,0,0.12)' : 'none',
                        animationDelay: isMotionEnabled ? `${stIdx * 0.2 + nIdx * 0.08}s` : '0s'
                      }}
                    >
                      <div style={{
                        width: `${nodeCirclePx}px`,
                        height: `${nodeCirclePx}px`,
                        borderRadius: '50%',
                        backgroundColor: isPill ? 'rgba(255,255,255,0.2)' : (colors.isDark ? 'rgba(255,255,255,0.15)' : 'rgba(36,26,23,0.08)'),
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexShrink: 0
                      }}>
                        <DynamicIcon name={node.icon || 'Zap'} size={nodeIconSize} color={isPill ? colors.background : colors.icon} />
                      </div>
                      <span style={{ fontSize: isPill ? '22px' : '19px', fontWeight: '800', lineHeight: '1.2' }}>
                        {node.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {nextStage && (() => {
                const curCount = nodes.length;
                const nextCount = (nextStage.nodes || []).length;
                const markerId = `arrowhead-${stIdx}-${Math.floor(Math.random() * 1000000)}`;

                let lines = [];

                if (curCount === 1 && nextCount > 1) {
                  for (let j = 0; j < nextCount; j++) {
                    const sourceX = nextCount > 1 ? 42 + (j / (nextCount - 1)) * 16 : 50;
                    const targetX = ((j + 0.5) / nextCount) * 100;
                    lines.push({ x1: sourceX, y1: 2, x2: targetX, y2: 30 });
                  }
                } else if (curCount > 1 && nextCount === 1) {
                  for (let i = 0; i < curCount; i++) {
                    const sourceX = ((i + 0.5) / curCount) * 100;
                    const targetX = curCount > 1 ? 38 + (i / (curCount - 1)) * 24 : 50;
                    lines.push({ x1: sourceX, y1: 2, x2: targetX, y2: 30 });
                  }
                } else if (curCount === 1 && nextCount === 1) {
                  lines.push({ x1: 50, y1: 2, x2: 50, y2: 30 });
                } else {
                  if (curCount === nextCount) {
                    for (let i = 0; i < curCount; i++) {
                      const x = ((i + 0.5) / curCount) * 100;
                      lines.push({ x1: x, y1: 2, x2: x, y2: 30 });
                    }
                  } else {
                    for (let i = 0; i < curCount; i++) {
                      const sourceX = ((i + 0.5) / curCount) * 100;
                      const targetX = ((i + 0.5) / nextCount) * 100;
                      lines.push({ x1: sourceX, y1: 2, x2: targetX, y2: 30 });
                    }
                  }
                }

                return (
                  <svg 
                    viewBox="0 0 100 36" 
                    preserveAspectRatio="none"
                    style={{
                      width: '100%',
                      height: '34px',
                      overflow: 'visible',
                      margin: '-2px 0'
                    }}
                  >
                    <defs>
                      <marker
                        id={markerId}
                        viewBox="0 0 10 10"
                        refX="5"
                        refY="5"
                        markerWidth="5"
                        markerHeight="5"
                        orient="auto-start-reverse"
                      >
                        <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill={colors.headline} opacity="0.85" />
                      </marker>
                    </defs>
                    {lines.map((l, idx) => (
                      <React.Fragment key={idx}>
                        <line
                          x1={`${l.x1}%`}
                          y1={l.y1}
                          x2={`${l.x2}%`}
                          y2={l.y2}
                          stroke={colors.headline}
                          strokeWidth="1.5"
                          strokeDasharray={lines.length > 8 ? "3 2" : "none"}
                          markerEnd={`url(#${markerId})`}
                          opacity="0.75"
                        />
                        <DataFlowParticles
                          x1={l.x1}
                          y1={l.y1}
                          x2={l.x2}
                          y2={l.y2}
                          colors={colors}
                          styleKey={slide.motion?.particleStyle || 'dot'}
                          speedKey={slide.motion?.speed || 'normal'}
                          isExporting={isExporting}
                          delay={stIdx * 0.2 + idx * 0.1}
                        />
                      </React.Fragment>
                    ))}
                  </svg>
                );
              })()}
            </React.Fragment>
          );
        })}
      </div>
    );
  } else if (slide.flowLayout === 'mermaid') {
    return (
      <div style={{ width: '100%', display: 'flex', justifyContent: flexAlign === 'flex-start' ? 'flex-start' : (flexAlign === 'flex-end' ? 'flex-end' : 'center') }}>
        <MermaidDiagram 
          code={slide.mermaidCode || `graph TD\n  A[WhatsApp Lead] --> B[n8n Automation]\n  B --> C[CRM System]\n  B --> D[ERP Database]\n  B --> E[Supabase AI]\n  C --> F[Human Sales Team]\n  D --> F\n  E --> F`} 
          colors={colors} 
        />
      </div>
    );
  } else {
    // Standard Horizontal Flow Layout
    const isMotionEnabled = slide.motion?.enabled !== false && !isExporting;
    return (
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: (slide.flowNodes || []).length >= 5 ? '12px 14px' : '16px 20px',
        justifyContent: flexAlign === 'flex-start' ? 'flex-start' : (flexAlign === 'flex-end' ? 'flex-end' : 'center'),
        alignItems: 'center',
        width: '100%',
        margin: '12px 0'
      }}>
        {(slide.flowNodes || [
          { label: 'WhatsApp', icon: 'MessageSquare' },
          { label: 'n8n', icon: 'Workflow' },
          { label: 'Database\n(Supabase)', icon: 'Database' },
          { label: 'CRM\n(Odoo)', icon: 'Layers' }
        ]).map((node, idx, arr) => {
          if (!node) node = {};
          const globalScale = (slide.globalIconSize || 100) / 100;
          const count = (slide.flowNodes || []).length;
          const baseIconSize = count >= 6 ? 22 : (count >= 5 ? 26 : 32);
          const nodeIconSize = Math.round((node.iconSize || baseIconSize) * globalScale);
          const baseCirclePx = count >= 6 ? 48 : (count >= 5 ? 56 : 64);
          const nodeCirclePx = Math.round(baseCirclePx * (nodeIconSize / baseIconSize));
          const labelSize = count >= 6 ? '18px' : (count >= 5 ? '20px' : '22px');

          return (
            <React.Fragment key={idx}>
              <div 
                className={`flow-node ${isMotionEnabled ? 'motion-slide-in' : ''}`} 
                style={{ 
                  flex: '0 0 auto', 
                  maxWidth: count >= 5 ? '140px' : '170px',
                  animationDelay: isMotionEnabled ? `${idx * 0.15}s` : '0s'
                }}
              >
                <div className="flow-node-circle" style={{
                  width: `${nodeCirclePx}px`,
                  height: `${nodeCirclePx}px`,
                  color: colors.icon,
                  borderColor: colors.divider,
                  backgroundColor: colors.isDark ? 'rgba(255,255,255,0.08)' : 'rgba(36,26,23,0.05)'
                }}>
                  {node.imageUrl ? (
                    node.imageUrl.trim().startsWith('<svg') ? (
                      <div className="flow-node-svg" style={{ width: nodeIconSize * 1.3, height: nodeIconSize * 1.3 }} dangerouslySetInnerHTML={{ __html: node.imageUrl }} />
                    ) : (
                      <img src={node.imageUrl} alt={node.label} style={{ width: '80%', height: '80%', objectFit: 'contain', borderRadius: '50%' }} />
                    )
                  ) : (
                    <DynamicIcon name={node.icon || 'Zap'} size={nodeIconSize} color={colors.icon} />
                  )}
                </div>
                <div className="flow-node-label" style={{ color: colors.primaryText, fontSize: labelSize }}>
                  {node.label}
                </div>
              </div>
              {idx < arr.length - 1 && (
                <div className="flow-arrow" style={{ color: colors.icon, fontSize: count >= 5 ? '20px' : '26px' }}>
                  →
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    );
  }
};

// Sub-component for rendering Single Image Poster Mode
const SingleImageRenderer = ({ slide, colors, titleFontScale, bodyFontScale, activeFontFamily, handleMouseDownImage, isExporting = false }) => {
  const singleLayout = slide.singleLayout || 'statement';
  const placement = slide.singleImagePlacement || 'none';
  const hasImage = Boolean(slide.imageUrl && placement !== 'none');

  const renderImageElement = (targetPlacement) => {
    if (!hasImage || placement !== targetPlacement) return null;

    const treatment = slide.imageTreatment || 'editorial';
    const fit = slide.imageFit || 'cover';
    const shape = slide.imageShape || 'rounded';
    const opacity = (slide.imageOpacity !== undefined ? slide.imageOpacity : 100) / 100;

    let borderRadius = '16px';
    if (shape === 'original') borderRadius = '0px';
    else if (shape === 'rounded') borderRadius = '20px';
    else if (shape === 'circle') borderRadius = '50%';
    else if (shape === 'blob') borderRadius = '40% 60% 70% 30% / 50% 30% 70% 50%';
    else if (shape === 'full_bleed') borderRadius = '0px';

    let wrapperStyle = {
      position: 'relative',
      overflow: 'hidden',
      borderRadius,
      opacity,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      boxSizing: 'border-box',
      width: '100%',
      margin: '14px 0'
    };

    if (treatment === 'editorial') {
      wrapperStyle = {
        ...wrapperStyle,
        padding: '10px',
        backgroundColor: colors.isDark ? 'rgba(255,255,255,0.06)' : 'rgba(36,26,23,0.04)',
        border: `1.5px solid ${colors.divider}`
      };
    } else if (treatment === 'soft') {
      wrapperStyle = {
        ...wrapperStyle,
        boxShadow: '0 16px 36px rgba(0,0,0,0.12)'
      };
    } else if (treatment === 'card') {
      wrapperStyle = {
        ...wrapperStyle,
        padding: '16px',
        backgroundColor: colors.isDark ? 'rgba(255,255,255,0.1)' : 'rgba(244,233,226,0.5)',
        border: `2px solid ${colors.headline}`
      };
    }

    if (slide.imageBorder) {
      wrapperStyle.border = `${slide.imageBorderWidth || 2}px solid ${slide.imageBorderColor || colors.headline}`;
    }
    if (slide.imageShadow) {
      wrapperStyle.boxShadow = '0 12px 32px rgba(0,0,0,0.15)';
    }

    let maxHeight = '420px';
    if (targetPlacement === 'top' || targetPlacement === 'bottom' || targetPlacement === 'center') maxHeight = '360px';
    if (targetPlacement === 'replace_headline' || targetPlacement === 'replace_body') maxHeight = '480px';
    if (targetPlacement === 'split_left' || targetPlacement === 'split_right' || targetPlacement === 'left' || targetPlacement === 'right') maxHeight = '520px';

    return (
      <div className={`single-image-box treatment-${treatment}`} style={wrapperStyle}>
        <img 
          src={slide.imageUrl} 
          alt="Single Image Visual" 
          style={{
            width: '100%',
            height: '100%',
            maxHeight,
            objectFit: fit,
            borderRadius: shape === 'blob' ? borderRadius : (treatment === 'editorial' || treatment === 'card' ? `calc(${borderRadius} - 6px)` : borderRadius),
            display: 'block'
          }} 
        />
        {slide.imageOverlay && (
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: slide.imageOverlayColor || '#000000',
            opacity: (slide.imageOverlayOpacity || 40) / 100,
            pointerEvents: 'none'
          }} />
        )}
      </div>
    );
  };

  const isSplitLeft = placement === 'split_left' || placement === 'left';
  const isSplitRight = placement === 'split_right' || placement === 'right';

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center', position: 'relative' }}>
      
      {/* Full Background Image Layer */}
      {hasImage && placement === 'full_background' && (
        <div style={{ position: 'absolute', inset: -90, zIndex: 0, opacity: (slide.imageOpacity !== undefined ? slide.imageOpacity : 100) / 100 }}>
          <img src={slide.imageUrl} alt="Background" style={{ width: '100%', height: '100%', objectFit: slide.imageFit || 'cover' }} />
          {slide.imageOverlay && (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: slide.imageOverlayColor || '#000000', opacity: (slide.imageOverlayOpacity || 40) / 100 }} />
          )}
        </div>
      )}

      {/* Free Draggable Image Layer */}
      {hasImage && placement === 'custom_free' && (
        <>
          {/* Snap Guide Lines */}
          {slide.freeX === 50 && (
            <div style={{ position: 'absolute', top: -100, bottom: -100, left: '50%', width: '2px', backgroundColor: colors.highlight, borderStyle: 'dashed', opacity: 0.6, zIndex: 20, pointerEvents: 'none' }} />
          )}
          {slide.freeY === 50 && (
            <div style={{ position: 'absolute', left: -100, right: -100, top: '50%', height: '2px', backgroundColor: colors.highlight, borderStyle: 'dashed', opacity: 0.6, zIndex: 20, pointerEvents: 'none' }} />
          )}

          <div
            onMouseDown={handleMouseDownImage}
            style={{
              position: 'absolute',
              left: `${slide.freeX !== undefined ? slide.freeX : 50}%`,
              top: `${slide.freeY !== undefined ? slide.freeY : 50}%`,
              width: `${(slide.freeWidth || 460) * ((slide.freeScale || 100) / 100)}px`,
              height: `${(slide.freeHeight || 320) * ((slide.freeScale || 100) / 100)}px`,
              transform: 'translate(-50%, -50%)',
              zIndex: slide.imageZIndex || 1,
              cursor: 'move',
              userSelect: 'none',
              borderRadius: slide.imageShape === 'circle' ? '50%' : (slide.imageShape === 'rounded' ? '20px' : '0px'),
              boxShadow: '0 12px 32px rgba(0,0,0,0.18)',
              overflow: 'hidden',
              opacity: (slide.imageOpacity !== undefined ? slide.imageOpacity : 100) / 100
            }}
            title="Drag image directly anywhere on canvas!"
          >
            <img src={slide.imageUrl} alt="Free canvas element" style={{ width: '100%', height: '100%', objectFit: slide.imageFit || 'cover', pointerEvents: 'none' }} />
            {slide.imageOverlay && (
              <div style={{ position: 'absolute', inset: 0, backgroundColor: slide.imageOverlayColor || '#000000', opacity: (slide.imageOverlayOpacity || 40) / 100, pointerEvents: 'none' }} />
            )}
          </div>
        </>
      )}

      {/* Category Tag */}
      {(slide.categoryTag || slide.tag) && (
        <div className="slide-category-tag" style={{ color: colors.smallLabel, zIndex: 2 }}>
          {slide.categoryTag || slide.tag}
        </div>
      )}

      {/* Split Image + Text Row OR Vertical Stack */}
      {(isSplitLeft || isSplitRight) ? (
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center', width: '100%', zIndex: 2, flexDirection: isSplitLeft ? 'row' : 'row-reverse' }}>
          <div style={{ flex: 1 }}>
            {renderImageElement(placement)}
          </div>
          <div style={{ flex: 1.2, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {slide.title && (
              <h1 style={{ fontSize: `${68 * titleFontScale}px`, color: colors.headline, fontFamily: activeFontFamily ? `"${activeFontFamily}", var(--font-heading)` : 'var(--font-heading)', lineHeight: 1.15, margin: 0 }}
                dangerouslySetInnerHTML={{ __html: renderRichText(slide.title, colors.highlight, colors.background, colors.isDark).__html.replace(/\n/g, '<br/>') }}
              />
            )}
            {slide.subtitle && (
              <div style={{ fontSize: `${32 * bodyFontScale}px`, color: colors.primaryText, opacity: 0.9, lineHeight: 1.3 }}
                dangerouslySetInnerHTML={{ __html: renderRichText(slide.subtitle, colors.highlight, colors.background, colors.isDark).__html }}
              />
            )}
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', zIndex: 2 }}>
          
          {/* Top Image Placement */}
          {renderImageElement('top')}

          {/* Headline OR Replace Headline Image */}
          {placement === 'replace_headline' ? (
            renderImageElement('replace_headline')
          ) : (
            slide.title && (
              <h1 
                className="slide-title single-title" 
                style={{ 
                  fontSize: `${(singleLayout === 'metric_result' ? 68 : 82) * titleFontScale}px`,
                  fontFamily: activeFontFamily ? `"${activeFontFamily}", var(--font-heading)` : 'var(--font-heading)',
                  color: colors.headline,
                  lineHeight: 1.15,
                  margin: 0
                }}
                dangerouslySetInnerHTML={{ __html: renderRichText(slide.title, colors.highlight, colors.background, colors.isDark).__html.replace(/\n/g, '<br/>') }}
              />
            )
          )}

          {/* Center Image Placement */}
          {renderImageElement('center')}

          {/* Layout Specific Core Visual Body Element */}
          {placement === 'replace_body' ? (
            renderImageElement('replace_body')
          ) : (
            <>
              {singleLayout === 'problem_insight' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', margin: '12px 0' }}>
                  {/* Problem Block */}
                  <div style={{ padding: '24px', borderRadius: '20px', backgroundColor: colors.isDark ? 'rgba(255,255,255,0.06)' : 'rgba(36,26,23,0.04)', border: `1.5px solid ${colors.divider}` }}>
                    <div style={{ fontSize: '18px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.15em', color: colors.smallLabel, marginBottom: '10px' }}>
                      {slide.problemTitle || 'THE PROBLEM'}
                    </div>
                    <div style={{ fontSize: '32px', fontWeight: '600', color: colors.primaryText, lineHeight: '1.3', whiteSpace: 'pre-line' }}>
                      {slide.problemText || "Your team isn't slow.\nYour systems are making them repeat the same work."}
                    </div>
                  </div>

                  {/* Insight Block */}
                  <div style={{ padding: '28px', borderRadius: '20px', backgroundColor: colors.isDark ? 'rgba(255,255,255,0.12)' : colors.highlight, color: colors.isDark ? colors.headline : colors.background, boxShadow: '0 12px 32px rgba(0,0,0,0.12)' }}>
                    <div style={{ fontSize: '18px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.15em', opacity: 0.9, marginBottom: '10px' }}>
                      {slide.insightTitle || 'THE INSIGHT'}
                    </div>
                    <div style={{ fontSize: '36px', fontWeight: '800', lineHeight: '1.2' }}>
                      {slide.insightText || 'Fix the workflow, not the people.'}
                    </div>
                  </div>
                </div>
              )}

              {singleLayout === 'before_after' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', margin: '12px 0' }}>
                  {/* Before Card */}
                  <div style={{ padding: '24px', borderRadius: '20px', backgroundColor: colors.isDark ? 'rgba(255,255,255,0.05)' : 'rgba(36,26,23,0.04)', border: `1.5px solid ${colors.divider}` }}>
                    <div style={{ fontSize: '20px', fontWeight: '800', color: '#D9534F', marginBottom: '12px', letterSpacing: '0.1em' }}>
                      {slide.beforeTitle || 'BEFORE'}
                    </div>
                    <div style={{ fontSize: '28px', fontWeight: '700', color: colors.primaryText, lineHeight: '1.3' }}>
                      {slide.beforeText || 'Manual → Copy → CRM → Follow-up'}
                    </div>
                  </div>

                  {/* After Card */}
                  <div style={{ padding: '24px', borderRadius: '20px', backgroundColor: colors.isDark ? 'rgba(255,255,255,0.1)' : 'rgba(77, 7, 16, 0.08)', border: `2px solid ${colors.highlight}` }}>
                    <div style={{ fontSize: '20px', fontWeight: '800', color: colors.highlight, marginBottom: '12px', letterSpacing: '0.1em' }}>
                      {slide.afterTitle || 'AFTER'}
                    </div>
                    <div style={{ fontSize: '28px', fontWeight: '800', color: colors.headline, lineHeight: '1.3' }}>
                      {slide.afterText || 'Capture → Automate → Sync → Human'}
                    </div>
                  </div>
                </div>
              )}

              {singleLayout === 'metric_result' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', margin: '16px 0' }}>
                  <div style={{ fontSize: '110px', fontWeight: '900', fontFamily: activeFontFamily ? `"${activeFontFamily}", var(--font-heading)` : 'var(--font-heading)', color: colors.highlight, lineHeight: 1.0, letterSpacing: '-0.02em' }}>
                    {slide.metricValue || '9 weeks/year'}
                  </div>
                  <div className="slide-divider" style={{ backgroundColor: colors.divider, margin: '8px 0' }} />
                  <div style={{ fontSize: '34px', fontWeight: '600', color: colors.primaryText, opacity: 0.9 }}>
                    {slide.metricLabel || 'Saved per engineer by automating pull request reviews and deployments.'}
                  </div>
                </div>
              )}

              {singleLayout === 'technical_principle' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', margin: '12px 0' }}>
                  <div style={{ padding: '36px', borderRadius: '24px', backgroundColor: colors.isDark ? 'rgba(255,255,255,0.08)' : 'rgba(244,233,226,0.6)', border: `2px solid ${colors.divider}` }}>
                    <div style={{ fontSize: '18px', fontWeight: '800', letterSpacing: '0.2em', textTransform: 'uppercase', color: colors.highlight, marginBottom: '16px' }}>
                      {slide.principleNumber || 'TECHNICAL PRINCIPLE #01'}
                    </div>
                    <div 
                      style={{ fontSize: `${42 * titleFontScale}px`, fontWeight: '800', fontFamily: activeFontFamily ? `"${activeFontFamily}", var(--font-heading)` : 'var(--font-heading)', color: colors.headline, lineHeight: '1.25' }}
                      dangerouslySetInnerHTML={renderRichText(slide.principleQuote || '"Don\'t automate the decision.\nAutomate everything around it."', colors.highlight, colors.background, colors.isDark)}
                    />
                  </div>
                  {slide.content && (
                    <div 
                      style={{ 
                        fontSize: `${30 * bodyFontScale}px`, 
                        color: colors.primaryText,
                        fontWeight: 500,
                        lineHeight: 1.35,
                        whiteSpace: 'pre-line'
                      }}
                      dangerouslySetInnerHTML={renderRichText(slide.content, colors.highlight, colors.background, colors.isDark)}
                    />
                  )}
                </div>
              )}

              {singleLayout === 'flow_diagram' && (
                <div style={{ width: '100%', marginTop: '6px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  {slide.content && (
                    <div 
                      style={{ 
                        fontSize: `${30 * bodyFontScale}px`, 
                        color: colors.primaryText,
                        fontWeight: 500,
                        lineHeight: 1.35,
                        marginBottom: '12px',
                        width: '100%'
                      }}
                      dangerouslySetInnerHTML={renderRichText(slide.content, colors.highlight, colors.background, colors.isDark)}
                    />
                  )}
                  <FlowDiagramContent slide={slide} colors={colors} isExporting={isExporting} />
                </div>
              )}

              {/* Subtitle / Content if statement or generic */}
              {(singleLayout === 'statement' || singleLayout === 'image_text') && slide.subtitle && (
                <div style={{ fontSize: '34px', fontWeight: 600, color: colors.primaryText, opacity: 0.9, lineHeight: 1.35 }}
                  dangerouslySetInnerHTML={{ __html: renderRichText(slide.subtitle, colors.highlight, colors.background, colors.isDark).__html }}
                />
              )}
            </>
          )}

          {/* Bottom Image Placement */}
          {renderImageElement('bottom')}
        </div>
      )}
    </div>
  );
};

// Sub-component for rendering Carousel Slide Mode
const CarouselSlideRenderer = ({ slide, colors, titleFontScale, bodyFontScale, activeFontFamily, isExporting = false }) => {
  let totalFlowCount = 0;
  if (slide.type === 'flow' || slide.singleLayout === 'flow_diagram') {
    if (slide.flowLayout === 'vertical' || !slide.flowLayout || slide.flowLayout === 'horizontal') {
      totalFlowCount = (slide.flowNodes || []).length;
    } else if (slide.flowLayout === 'branched') {
      totalFlowCount = (slide.flowStages || []).length;
    }
  }

  let autoTitleScale = 1;
  if ((slide.type === 'flow' || slide.singleLayout === 'flow_diagram') && totalFlowCount >= 4) {
    autoTitleScale = totalFlowCount >= 6 ? 0.65 : (totalFlowCount >= 5 ? 0.72 : 0.82);
  }

  const baseSize = (slide.type === 'cover' ? 98 : (slide.type === 'cta' || slide.type === 'bridge' ? 86 : 74));
  const finalSize = baseSize * titleFontScale * autoTitleScale;
  const placement = slide.singleImagePlacement || (slide.imageUrl ? 'bottom' : 'none');

  const renderImageBlock = (extraStyle = {}) => {
    if (!slide.imageUrl) return null;
    return (
      <div 
        className="slide-custom-image-container"
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: '16px',
          marginBottom: '16px',
          width: '100%',
          overflow: 'hidden',
          zIndex: 2,
          ...extraStyle
        }}
      >
        <img 
          src={slide.imageUrl} 
          alt="Slide media content" 
          className={`slide-custom-image shape-${slide.imageShape || 'rectangle'} size-${slide.imageSize || 'medium'} fit-${slide.imageFit || 'cover'}`} 
          style={{
            width: slide.imageSize === 'small' ? '280px' :
                   slide.imageSize === 'medium' ? '460px' :
                   slide.imageSize === 'large' ? '680px' : '100%',
            height: slide.imageShape === 'circle' ? (
                      slide.imageSize === 'small' ? '280px' :
                      slide.imageSize === 'medium' ? '460px' :
                      slide.imageSize === 'large' ? '680px' : '380px'
                    ) : 'auto',
            maxHeight: slide.imageSize === 'full' ? '540px' : '420px',
            borderRadius: slide.imageShape === 'circle' ? '50%' : (slide.imageShape === 'original' ? '0px' : '16px'),
            objectFit: slide.imageFit === 'contain' ? 'contain' : 'cover',
            objectPosition: 'center',
            border: `1px solid ${colors.divider}`,
            boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
            backgroundColor: colors.isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
            transition: 'all 0.2s ease'
          }}
        />
      </div>
    );
  };

  return (
    <>
      {/* 1. Placement: Full Background */}
      {placement === 'full_background' && slide.imageUrl && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, overflow: 'hidden', borderRadius: 'inherit' }}>
          <img src={slide.imageUrl} alt="Background" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.28 }} />
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: colors.isDark ? 'rgba(0,0,0,0.4)' : 'rgba(255,255,255,0.35)' }} />
        </div>
      )}

      {/* 2. Placement: Top */}
      {placement === 'top' && renderImageBlock()}

      {/* Small Category Label */}
      {(slide.categoryTag || slide.tag) && (
        <div className="slide-category-tag" style={{ color: colors.smallLabel, zIndex: 2 }}>
          {slide.categoryTag || slide.tag}
        </div>
      )}

      {/* Headline Title (Hidden if replace_headline) */}
      {slide.title && placement !== 'replace_headline' && (
        <h1 
          className={`slide-title ${slide.type}`} 
          style={{ 
            fontSize: `${finalSize}px`,
            fontFamily: activeFontFamily ? `"${activeFontFamily}", var(--font-heading)` : 'var(--font-heading)',
            color: colors.headline,
            textAlign: 'left',
            lineHeight: 1.15,
            marginBottom: autoTitleScale < 1 ? `${Math.max(12, 28 * autoTitleScale)}px` : '28px',
            zIndex: 2
          }}
          dangerouslySetInnerHTML={{ __html: renderRichText(slide.title, colors.highlight, colors.background, colors.isDark).__html.replace(/\n/g, '<br/>') }}
        />
      )}

      {/* Placement: Replace Headline */}
      {placement === 'replace_headline' && renderImageBlock()}

      {/* Subtitle / Sub-headline */}
      {slide.subtitle && (
        <div 
          style={{ 
            fontSize: `${38 * bodyFontScale}px`, 
            color: colors.headline,
            fontWeight: 600,
            marginBottom: '24px',
            fontFamily: activeFontFamily ? `"${activeFontFamily}", var(--font-heading)` : 'var(--font-heading)',
            zIndex: 2
          }}
          dangerouslySetInnerHTML={{ __html: renderRichText(slide.subtitle, colors.highlight, colors.background, colors.isDark).__html }}
        />
      )}

      {/* Placement: Center */}
      {placement === 'center' && renderImageBlock()}

      {/* Slide Divider Line */}
      {(slide.showDivider === true || (slide.showDivider !== false && (slide.type === 'icon_list' || slide.type === 'dark_results' || slide.type === 'cta' || slide.type === 'takeaway'))) && (
        <div className="slide-divider" style={{ backgroundColor: colors.divider, zIndex: 2 }} />
      )}

      {/* Body Content Area / Split Layout / Replace Body */}
      {placement === 'replace_body' ? (
        renderImageBlock()
      ) : (placement === 'split_left' || placement === 'left' || placement === 'split_right' || placement === 'right') ? (
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center', width: '100%', margin: '12px 0', zIndex: 2 }}>
          {(placement === 'split_left' || placement === 'left') && (
            <div style={{ flex: '1 1 45%', width: '45%' }}>{renderImageBlock()}</div>
          )}
          <div style={{ flex: '1 1 55%', width: '55%', fontSize: `${34 * bodyFontScale}px`, color: colors.primaryText, lineHeight: 1.4 }}>
            <div dangerouslySetInnerHTML={{ __html: renderRichText(slide.content || '', colors.highlight, colors.background, colors.isDark).__html.replace(/\n/g, '<br/>') }} />
          </div>
          {(placement === 'split_right' || placement === 'right') && (
            <div style={{ flex: '1 1 45%', width: '45%' }}>{renderImageBlock()}</div>
          )}
        </div>
      ) : (
        /* Standard Body Content Area */
        <div 
          className={`slide-body ${slide.type}`} 
          style={{ 
            fontSize: `${(slide.type === 'comparison' || slide.type === 'tools' ? 32 : (slide.type === 'cta' || slide.type === 'bridge' ? 36 : 36)) * bodyFontScale}px`, 
            color: colors.primaryText,
            width: '100%',
            zIndex: 2
          }}
        >
          {slide.type === 'flow' || slide.singleLayout === 'flow_diagram' ? (
            <div style={{ width: '100%', marginTop: '6px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              {slide.content && (
                <div 
                  style={{ 
                    fontSize: `${30 * bodyFontScale}px`, 
                    color: colors.primaryText,
                    fontWeight: 500,
                    lineHeight: 1.35,
                    marginBottom: '12px',
                    width: '100%'
                  }}
                  dangerouslySetInnerHTML={renderRichText(slide.content, colors.highlight, colors.background, colors.isDark)}
                />
              )}
              <FlowDiagramContent slide={slide} colors={colors} isExporting={isExporting} />
            </div>
          ) : slide.type === 'timeline' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '22px', width: '100%', marginTop: '12px' }}>
              {slide.content && (
                <div 
                  style={{ 
                    fontSize: `${30 * bodyFontScale}px`, 
                    color: colors.primaryText,
                    fontWeight: 500,
                    lineHeight: 1.35,
                    marginBottom: '4px'
                  }}
                  dangerouslySetInnerHTML={renderRichText(slide.content, colors.highlight, colors.background, colors.isDark)}
                />
              )}
              {(slide.items || slide.steps || [
                { label: 'Phase 1: Audit & Process Mapping' },
                { label: 'Phase 2: n8n Workflow Build' },
                { label: 'Phase 3: Testing & Deployment' }
              ]).map((item, idx) => {
                if (!item) item = {};
                const itemLabel = typeof item === 'string' ? item : (item.label || '');
                const globalScale = (slide.globalIconSize || 100) / 100;
                const baseFontSize = (typeof item === 'object' && item !== null && item.iconSize) ? item.iconSize : 26;
                const finalFontSize = Math.round(baseFontSize * globalScale);
                const finalCirclePx = Math.max(36, Math.round(56 * (finalFontSize / 26)));

                const isMotion = !isExporting;
                const stepDelay = isMotion ? `${idx * 0.22}s` : '0s';
                const circleDelay = isMotion ? `${idx * 0.22 + 0.06}s` : '0s';
                const totalItems = (slide.items || slide.steps || [{},{},{}]).length;

                return (
                  <React.Fragment key={idx}>
                    <div
                      className={isMotion ? 'anim-item-left' : ''}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '20px',
                        animationDelay: stepDelay,
                        position: 'relative'
                      }}
                    >
                      {/* Step Number Circle with pop-in */}
                      <div
                        style={{
                          width: `${finalCirclePx}px`,
                          height: `${finalCirclePx}px`,
                          borderRadius: '50%',
                          backgroundColor: colors.highlight,
                          color: colors.background,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 'bold',
                          fontSize: `${finalFontSize}px`,
                          flexShrink: 0,
                          boxShadow: isMotion
                            ? `0 6px 18px rgba(77,7,16,0.22), 0 0 0 4px ${colors.isDark ? 'rgba(255,255,255,0.06)' : 'rgba(77,7,16,0.08)'}`
                            : '0 4px 12px rgba(0,0,0,0.1)',
                          animation: isMotion
                            ? `cardScaleIn 0.5s cubic-bezier(0.34,1.56,0.64,1) ${circleDelay} both`
                            : 'none',
                          position: 'relative',
                          zIndex: 2
                        }}
                      >
                        {idx + 1}

                        {/* Subtle pulsing aura ring on each step circle */}
                        {isMotion && (
                          <div style={{
                            position: 'absolute',
                            inset: '-5px',
                            borderRadius: '50%',
                            border: `2px solid ${colors.highlight}`,
                            opacity: 0,
                            animation: `techAuraPulse 2.4s ease-in-out ${parseFloat(circleDelay) + 0.5}s infinite`
                          }} />
                        )}
                      </div>

                      {/* Label text */}
                      <span
                        style={{
                          fontSize: `${34 * bodyFontScale}px`,
                          fontWeight: 600,
                          color: colors.primaryText,
                          lineHeight: 1.3
                        }}
                        dangerouslySetInnerHTML={renderRichText(itemLabel, colors.highlight, colors.background, colors.isDark)}
                      />
                    </div>

                    {/* Animated connector line drawn between steps */}
                    {idx < totalItems - 1 && (
                      <div style={{
                        marginLeft: `${Math.round(finalCirclePx / 2) - 1}px`,
                        height: '14px',
                        width: '2px',
                        marginTop: '-14px',
                        marginBottom: '-10px'
                      }}>
                        <svg
                          viewBox="0 0 2 14"
                          width="2"
                          height="14"
                          style={{ display: 'block', overflow: 'visible' }}
                        >
                          <line
                            x1="1" y1="0" x2="1" y2="14"
                            stroke={colors.highlight}
                            strokeWidth="2"
                            strokeDasharray="14"
                            strokeDashoffset={isMotion ? 14 : 0}
                            opacity="0.55"
                            style={isMotion ? {
                              animation: `drawConnector 0.45s ease ${parseFloat(stepDelay) + 0.28}s forwards`
                            } : {}}
                          />
                        </svg>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          ) : slide.type === 'checklist' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', marginTop: '12px' }}>
              {slide.content && (
                <div 
                  style={{ 
                    fontSize: `${30 * bodyFontScale}px`, 
                    color: colors.primaryText,
                    fontWeight: 500,
                    lineHeight: 1.35,
                    marginBottom: '4px'
                  }}
                  dangerouslySetInnerHTML={renderRichText(slide.content, colors.highlight, colors.background, colors.isDark)}
                />
              )}
              {(slide.items || slide.checklistItems || [
                { icon: 'CheckCircle2', label: 'Automated lead qualification' },
                { icon: 'CheckCircle2', label: 'Instant CRM synchronization' },
                { icon: 'CheckCircle2', label: 'Real-time notifications sent to Slack' }
              ]).map((item, idx) => {
                if (!item) item = {};
                const itemLabel = typeof item === 'string' ? item : (item.label || '');
                const itemIcon = typeof item === 'object' ? (item.icon || 'CheckCircle2') : 'CheckCircle2';
                const globalScale = (slide.globalIconSize || 100) / 100;
                const baseIconSize = (typeof item === 'object' && item.iconSize) ? item.iconSize : 28;
                const finalIconSize = Math.round(baseIconSize * globalScale);
                const finalBoxPx = Math.max(36, Math.round(54 * (finalIconSize / 28)));

                return (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{
                      width: `${finalBoxPx}px`,
                      height: `${finalBoxPx}px`,
                      borderRadius: '16px',
                      backgroundColor: 'transparent',
                      border: `2px solid ${colors.highlight || colors.primary}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <DynamicIcon name={itemIcon} size={finalIconSize} color={itemIcon === 'CheckCircle2' ? '#2E9A66' : (colors.highlight || colors.primary)} />
                    </div>
                    <span 
                      style={{ 
                        fontSize: `${34 * bodyFontScale}px`, 
                        fontWeight: 600, 
                        color: colors.primaryText,
                        lineHeight: 1.3 
                      }}
                      dangerouslySetInnerHTML={renderRichText(itemLabel, colors.highlight, colors.background, colors.isDark)}
                    />
                  </div>
                );
              })}
            </div>
          ) : (slide.type === 'icon_list' || slide.type === 'dark_results') ? (
            <div className="icon-list-container" style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', marginTop: '12px' }}>
              {slide.content && (
                <div 
                  style={{ 
                    fontSize: `${30 * bodyFontScale}px`, 
                    color: colors.primaryText,
                    fontWeight: 500,
                    lineHeight: 1.35,
                    marginBottom: '4px'
                  }}
                  dangerouslySetInnerHTML={renderRichText(slide.content, colors.highlight, colors.background, colors.isDark)}
                />
              )}
              {(slide.items || [
                { icon: 'Clock', label: 'Response time reduced by 80%' },
                { icon: 'TrendingUp', label: 'Follow-up automation increased conversions' },
                { icon: 'UserCheck', label: 'Team saved 15+ hours/week' },
                { icon: 'Target', label: 'Zero leads missed' }
              ]).map((item, idx) => {
                if (!item) item = {};
                const itemLabel = typeof item === 'string' ? item : (item.label || '');
                const itemIcon = typeof item === 'object' ? (item.icon || 'Sparkles') : 'Sparkles';
                const globalScale = (slide.globalIconSize || 100) / 100;
                const baseIconSize = (typeof item === 'object' && item.iconSize) ? item.iconSize : 30;
                const finalIconSize = Math.round(baseIconSize * globalScale);
                const finalCirclePx = Math.max(40, Math.round(60 * (finalIconSize / 30)));

                return (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    <div style={{
                      width: `${finalCirclePx}px`,
                      height: `${finalCirclePx}px`,
                      borderRadius: '50%',
                      backgroundColor: 'transparent',
                      border: `2px solid ${colors.highlight || colors.primary}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <DynamicIcon name={itemIcon} size={finalIconSize} color={colors.highlight || colors.primary} />
                    </div>
                    <span 
                      style={{ 
                        fontSize: `${34 * bodyFontScale}px`, 
                        fontWeight: 600, 
                        color: colors.primaryText,
                        lineHeight: 1.3 
                      }}
                      dangerouslySetInnerHTML={renderRichText(itemLabel, colors.highlight, colors.background, colors.isDark)}
                    />
                  </div>
                );
              })}
            </div>
          ) : slide.type === 'tools' ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '18px', width: '100%', marginTop: '12px' }}>
              {(slide.toolsList || [
                { name: 'OpenAI', description: 'LLM Orchestration & Intelligence', icon: 'OpenAI' },
                { name: 'n8n', description: 'Workflow Automation Engine', icon: 'Workflow' },
                { name: 'Supabase', description: 'Real-time Vector & Postgres DB', icon: 'Database' },
                { name: 'Odoo', description: 'Enterprise Business CRM', icon: 'Layers' }
              ]).map((tool, idx) => {
                if (!tool) tool = {};
                const globalScale = (slide.globalIconSize || 100) / 100;
                const baseIconSize = tool.iconSize || 32;
                const finalIconSize = Math.round(baseIconSize * globalScale);
                const finalBoxPx = Math.max(40, Math.round(56 * (finalIconSize / 32)));

                return (
                  <div 
                    key={idx} 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '16px', 
                      padding: '16px 20px', 
                      borderRadius: '20px', 
                      backgroundColor: colors.isDark ? 'rgba(255,255,255,0.08)' : 'rgba(36,26,23,0.04)', 
                      border: `1.5px solid ${colors.divider}`,
                      boxShadow: '0 4px 16px rgba(0,0,0,0.06)'
                    }}
                  >
                    <div style={{
                      width: `${finalBoxPx}px`,
                      height: `${finalBoxPx}px`,
                      borderRadius: '16px',
                      backgroundColor: 'transparent',
                      border: `2px solid ${colors.highlight || colors.primary}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <DynamicIcon name={tool.icon || tool.name || 'Sparkles'} size={finalIconSize} color={colors.highlight || colors.primary} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', overflow: 'hidden' }}>
                      <div style={{ fontSize: '24px', fontWeight: '800', color: colors.headline, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {tool.name || 'Tool Name'}
                      </div>
                      <div style={{ fontSize: '18px', fontWeight: '500', color: colors.primaryText, opacity: 0.85, lineHeight: 1.25 }}>
                        {tool.description || 'Tool Description'}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : slide.type === 'comparison' ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '36px', width: '100%', marginTop: '12px' }}>
              {/* Left Column: Don't / Before */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '12px', 
                    color: '#D9534F', 
                    fontSize: `${40 * bodyFontScale}px`, 
                    fontWeight: '800',
                    borderBottom: '3px solid #D9534F',
                    paddingBottom: '10px',
                    marginBottom: '18px'
                  }}
                >
                  <XCircle size={40 * bodyFontScale} color="#D9534F" />
                  <span>{slide.titleLeft !== undefined && slide.titleLeft !== '' ? slide.titleLeft : "Don't"}</span>
                </div>
                <ul style={{ paddingLeft: '24px', margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {(slide.contentLeft || '- Don\'t do manual tracking\n- Don\'t delay responses').split('\n').filter(line => line.trim() !== '').map((line, i) => (
                    <li key={i} style={{ color: colors.primaryText, fontSize: `${32 * bodyFontScale}px`, lineHeight: 1.45 }} dangerouslySetInnerHTML={renderRichText(line.replace(/^[-*•\d+.]\s*/, ''), colors.highlight, colors.background, colors.isDark)} />
                  ))}
                </ul>
              </div>

              {/* Right Column: Do / After */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <div 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '12px', 
                    color: '#2E9A66', 
                    fontSize: `${40 * bodyFontScale}px`, 
                    fontWeight: '800',
                    borderBottom: '3px solid #2E9A66',
                    paddingBottom: '10px',
                    marginBottom: '18px'
                  }}
                >
                  <CheckCircle2 size={40 * bodyFontScale} color="#2E9A66" /> 
                  <span>{slide.titleRight !== undefined && slide.titleRight !== '' ? slide.titleRight : "Do"}</span>
                </div>
                <ul style={{ paddingLeft: '24px', margin: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {(slide.contentRight || '- Automate lead capture\n- Instant CRM sync').split('\n').filter(line => line.trim() !== '').map((line, i) => (
                    <li key={i} style={{ color: colors.primaryText, fontSize: `${32 * bodyFontScale}px`, lineHeight: 1.45 }} dangerouslySetInnerHTML={renderRichText(line.replace(/^[-*•\d+.]\s*/, ''), colors.highlight, colors.background, colors.isDark)} />
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            (() => {
              const contentStr = slide.content || '';
              if (!contentStr) return null;

              const rawLines = contentStr.split('\n').filter(l => l.trim() !== '');
              if (rawLines.length === 0) return null;

              const isBulletListMode = Boolean(slide.isBulletList);
              const hasExplicitBullets = rawLines.some(l => /^[-*•]\s+/.test(l.trim()));

              if (isBulletListMode || hasExplicitBullets) {
                const introLines = [];
                const bulletItems = [];

                rawLines.forEach((line) => {
                  const trimmed = line.trim();
                  if (/^[-*•]\s+/.test(trimmed)) {
                    bulletItems.push(trimmed.replace(/^[-*•]\s+/, ''));
                  } else if (hasExplicitBullets && bulletItems.length === 0 && (trimmed.endsWith(':') || rawLines.indexOf(line) === 0)) {
                    introLines.push(trimmed);
                  } else if (isBulletListMode) {
                    if (bulletItems.length === 0 && introLines.length === 0 && trimmed.endsWith(':')) {
                      introLines.push(trimmed);
                    } else {
                      bulletItems.push(trimmed);
                    }
                  } else {
                    introLines.push(trimmed);
                  }
                });

                return (
                  <div className="slide-text-wrapper" style={{ width: '100%' }}>
                    {introLines.length > 0 && (
                      <div 
                        style={{ 
                          color: colors.primaryText, 
                          fontSize: `${36 * bodyFontScale}px`, 
                          fontWeight: 600, 
                          lineHeight: 1.35, 
                          marginBottom: '16px' 
                        }}
                        dangerouslySetInnerHTML={renderRichText(introLines.join('\n'), colors.highlight, colors.background, colors.isDark)}
                      />
                    )}

                    {bulletItems.length > 0 && (
                      <ul className="slide-bullets-list" style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingLeft: 0, margin: 0, listStyle: 'none' }}>
                        {bulletItems.map((item, idx) => (
                          <li 
                            key={idx} 
                            style={{ 
                              display: 'flex', 
                              alignItems: 'flex-start', 
                              gap: '16px', 
                              color: colors.primaryText,
                              fontSize: `${34 * bodyFontScale}px`,
                              lineHeight: 1.4
                            }}
                          >
                            <span style={{ 
                              display: 'inline-block', 
                              width: '12px', 
                              height: '12px', 
                              borderRadius: '50%', 
                              backgroundColor: colors.highlight, 
                              marginTop: '11px', 
                              flexShrink: 0 
                            }} />
                            <span dangerouslySetInnerHTML={renderRichText(item, colors.highlight, colors.background, colors.isDark)} />
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              }

              return (
                <div className="slide-text-wrapper">
                  <div style={{ color: colors.primaryText }} dangerouslySetInnerHTML={{ __html: renderRichText(contentStr, colors.highlight, colors.background, colors.isDark).__html.replace(/\n/g, '<br/>') }} />
                </div>
              );
            })()
          )}
        </div>
      )}

      {/* Universal CTA Pill Button (Renders whenever CTA Button Label is filled or slide.type === 'cta') */}
      {((slide.type === 'cta') || (slide.ctaButtonText && slide.ctaButtonText.trim() !== '') || (slide.ctaText && slide.ctaText.trim() !== '')) && (
        <div style={{ marginTop: '24px', zIndex: 2, width: '100%', display: 'flex', justifyContent: 'flex-start' }}>
          <div className="cta-pill-button" style={{ backgroundColor: colors.icon, color: colors.background }}>
            {slide.ctaButtonText || slide.ctaText || "Let's connect."}
          </div>
        </div>
      )}

      {/* Placement: Bottom or Default Image Placement */}
      {(placement === 'bottom' || (!placement && slide.imageUrl)) && renderImageBlock()}
    </>
  );
};

// --- MODERN MICROBLOG RENDERER (PDF MATCH) ---
const ModernMicroblogCarouselRenderer = ({ slide, colors, titleFontScale, bodyFontScale, activeFontFamily, isExporting = false }) => {
  const baseSize = slide.type === 'cover' ? 100 : 72;
  const finalSize = baseSize * titleFontScale;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', position: 'relative' }}>
      

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%', padding: '0 20px' }}>
        
        {/* Category Pill (White pill with colored text) */}
        {slide.type !== 'cover' && (slide.categoryTag || slide.tag) && (() => {
          const tagText = (slide.categoryTag || slide.tag || '').toUpperCase();
          let tagColor = colors.highlight || '#7B61FF';
          if (tagText.includes('SOLUTION') || tagText.includes('RESULT')) tagColor = colors.green || '#00D084';
          else if (tagText.includes('SYSTEM') || tagText.includes('BASE')) tagColor = colors.cyan || '#00D0D0';
          else if (tagText.includes('PROBLEM')) tagColor = colors.orange || '#FF6B35';
          else if (tagText.includes('FUTURE')) tagColor = '#000000';

          return (
            <div style={{ alignSelf: 'flex-start', padding: '8px 24px', backgroundColor: '#FFFFFF', borderRadius: '40px', marginBottom: '24px', marginTop: '0px' }}>
              <span style={{ 
                color: tagColor, 
                fontWeight: 800, fontSize: '18px', textTransform: 'uppercase', letterSpacing: '2px',
                fontFamily: activeFontFamily ? `"${activeFontFamily}", sans-serif` : 'Inter, sans-serif'
              }}>
                {slide.categoryTag || slide.tag}
              </span>
            </div>
          );
        })()}

        {/* Main Title */}
        {slide.title && (
          <h1 
            style={{ 
              fontSize: `${finalSize}px`,
              fontFamily: activeFontFamily ? `"${activeFontFamily}", sans-serif` : 'Inter, sans-serif',
              color: colors.primaryText,
              textAlign: 'left',
              lineHeight: 1.1,
              fontWeight: 900,
              letterSpacing: '-0.02em',
              margin: slide.type === 'cover' ? '80px 0 20px 0' : '0 0 24px 0',
              textTransform: 'none'
            }}
            dangerouslySetInnerHTML={{ __html: renderRichText(slide.title, colors.highlight, 'transparent', true).__html.replace(/\n/g, '<br/>') }}
          />
        )}

        {/* Cover Slide specific text and arrow */}
        {slide.type === 'cover' && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: '20px' }}>
            {/* Subtitle / Content */}
            <div style={{ width: '60%' }}>
              {slide.content && (
                <div 
                  style={{ 
                    fontSize: `${28 * bodyFontScale}px`, 
                    color: '#FFFFFF',
                    lineHeight: 1.5,
                    fontFamily: activeFontFamily ? `"${activeFontFamily}", sans-serif` : 'Inter, sans-serif',
                    fontWeight: 500
                  }}
                  dangerouslySetInnerHTML={{ __html: renderRichText(slide.content, '#00D0D0', 'transparent', true).__html.replace(/\n/g, '<br/>') }}
                />
              )}
            </div>
            
            {/* Huge Circle Arrow */}
            <div style={{ 
              width: '140px', height: '140px', 
              borderRadius: '50%', backgroundColor: '#7B61FF', border: '12px solid #FFFFFF',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginTop: '40px', marginRight: '10px'
            }}>
              <svg width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </div>
          </div>
        )}

        {/* Content Slides Text / Lists */}
        {slide.type !== 'cover' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Subtitle */}
            {slide.subtitle && (
              <div 
                style={{ 
                  fontSize: `${36 * bodyFontScale}px`, 
                  color: '#FFFFFF',
                  fontWeight: 600,
                  lineHeight: 1.4,
                  fontFamily: activeFontFamily ? `"${activeFontFamily}", sans-serif` : 'Inter, sans-serif'
                }}
                dangerouslySetInnerHTML={{ __html: renderRichText(slide.subtitle, '#7B61FF', 'transparent', true).__html }}
              />
            )}

            {/* Content area */}
            {slide.content && !slide.content.includes('=') && !slide.content.includes('AGENT ONLY') && (
              <div 
                style={{ 
                  fontSize: `${32 * bodyFontScale}px`, 
                  color: '#FFFFFF',
                  lineHeight: 1.5,
                  fontFamily: activeFontFamily ? `"${activeFontFamily}", sans-serif` : 'Inter, sans-serif'
                }}
                dangerouslySetInnerHTML={{ __html: renderRichText(slide.content, '#00D084', 'transparent', true).__html.replace(/\n/g, '<br/>') }}
              />
            )}

            {/* List Items (Standard bullet) */}
            {slide.type !== 'tools' && slide.type !== 'icon_list' && slide.type !== 'checklist' && (slide.items || slide.checklistItems) && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '10px', marginLeft: '10px' }}>
                {(slide.items || slide.checklistItems).map((item, idx) => {
                  const label = typeof item === 'string' ? item : item.label;
                  return (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                      <div style={{ color: '#FFFFFF', fontSize: `${32 * bodyFontScale}px`, marginTop: '-4px' }}>•</div>
                      <div 
                        style={{ fontSize: `${32 * bodyFontScale}px`, color: '#FFFFFF', lineHeight: 1.4, fontWeight: 500 }}
                        dangerouslySetInnerHTML={{ __html: renderRichText(label, '#00D084', 'transparent', true).__html }}
                      />
                    </div>
                  );
                })}
              </div>
            )}

            {/* Checklist Layout */}
            {slide.type === 'checklist' && (slide.checklistItems || slide.items) && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '10px' }}>
                {(slide.checklistItems || slide.items).map((item, idx) => {
                  if (!item) item = ''; // fallback
                  const label = typeof item === 'string' ? item : item.label;
                  return (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', padding: '16px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '16px' }}>
                      <div style={{ color: '#00D084', marginTop: '4px' }}>
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      </div>
                      <div 
                        style={{ fontSize: `${32 * bodyFontScale}px`, color: '#FFFFFF', lineHeight: 1.4, fontWeight: 500 }}
                        dangerouslySetInnerHTML={{ __html: renderRichText(label, '#00D084', 'transparent', true).__html }}
                      />
                    </div>
                  );
                })}
              </div>
            )}

            {/* Icon List Layout */}
            {slide.type === 'icon_list' && (slide.items) && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '16px' }}>
                {(slide.items).map((item, idx) => {
                  if (!item) item = ''; // fallback
                  const label = typeof item === 'string' ? item : (item.label || item.title);
                  const iconName = (typeof item === 'object' && item !== null) ? (item.icon || 'Star') : 'Star';
                  return (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                      <div style={{ width: '56px', height: '56px', borderRadius: '16px', backgroundColor: colors.highlight || '#7B61FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFF', flexShrink: 0 }}>
                        <DynamicIcon name={iconName} size={28 * (slide.globalIconSize || 100) / 100} color="#FFFFFF" />
                      </div>
                      <div 
                        style={{ fontSize: `${32 * bodyFontScale}px`, color: colors.primaryText, fontWeight: 700 }}
                        dangerouslySetInnerHTML={{ __html: renderRichText(label, colors.green || '#00D084', 'transparent', true).__html }}
                      />
                    </div>
                  );
                })}
              </div>
            )}

            {/* Flow Diagram Layout */}
            {(slide.type === 'flow' || slide.singleLayout === 'flow_diagram') && (
              <div style={{ width: '100%', transform: `translateY(${slide.diagramY !== undefined ? slide.diagramY : 0}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <FlowDiagramContent slide={slide} colors={colors} isExporting={isExporting} />
              </div>
            )}

            {/* Tools Grid Layout */}
            {slide.type === 'tools' && (slide.tools || slide.items) && (
              <div style={{ display: 'grid', gridTemplateColumns: `repeat(${slide.toolsColumns || 2}, 1fr)`, gap: '20px', marginTop: '20px', width: '100%' }}>
                {(slide.tools || slide.items).map((tool, idx) => {
                  if (!tool) tool = {}; // fallback
                  const name = tool.name || tool.label || tool.title;
                  const category = tool.category || tool.subtitle || tool.value;
                  const desc = tool.description || tool.text || tool.subtext;
                  const iconName = tool.icon || 'Box';
                  const scale = (slide.toolsScale || 100) / 100;
                  return (
                    <div key={idx} style={{ 
                      backgroundColor: colors.card || '#2A2A2A', 
                      borderRadius: '20px', 
                      padding: `${20 * scale}px`, 
                      display: 'flex', alignItems: 'center', gap: '16px', textAlign: 'left',
                      border: `1px solid ${colors.border || '#333'}`
                    }}>
                      <div style={{ flexShrink: 0, color: colors.highlight, marginTop: '2px' }}>
                        <DynamicIcon name={iconName} size={36 * scale * ((slide.globalIconSize || 100) / 100)} color={colors.highlight} />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <div style={{ color: colors.primaryText, fontWeight: 800, fontSize: `${24 * scale}px`, letterSpacing: '0.5px' }}>{name}</div>
                        {category && <div style={{ color: colors.green || '#00D084', fontSize: `${16 * scale}px`, marginTop: '4px', lineHeight: 1.3 }}>{category}</div>}
                        {desc && <div style={{ color: colors.muted || '#888', fontSize: `${14 * scale}px`, marginTop: '4px', lineHeight: 1.3 }}>{desc}</div>}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            
            {/* CTA specifics */}
            {slide.type === 'cta' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '10px' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={colors.green || '#00B860'} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <span 
                  style={{ color: colors.primaryText, fontWeight: 700, fontSize: '24px' }}
                  dangerouslySetInnerHTML={renderRichText(slide.callToAction || 'Follow me for more updates', colors.highlight, colors.background, colors.isDark)}
                />
              </div>
            )}

            {/* Takeaway / Quote at bottom */}
            {slide.type !== 'cta' && typeof slide.takeaway === 'string' && slide.takeaway.trim() !== '' && (
              <div style={{ 
                marginTop: 'auto', 
                paddingTop: '24px',
                textAlign: 'center', 
                color: colors.orange || '#FF6B35', 
                fontWeight: 900, 
                fontSize: `${28 * bodyFontScale}px`, 
                textTransform: 'uppercase', 
                letterSpacing: '2px',
                width: '100%'
              }}>
                <span dangerouslySetInnerHTML={renderRichText(slide.takeaway, colors.orange || '#FF6B35', 'transparent', true)} />
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};

const SlidePreview = forwardRef(({ slide, brandSettings, customProfilePhoto, mode, isLastSlide, slideIndex = 0, totalSlides = 9, onUpdateSlideMultiple, isExporting = false }, ref) => {
  const titleFontScale = slide.titleFontScale || 1;
  const bodyFontScale = slide.bodyFontScale || 1;
  const activeFontFamily = slide.fontFamily || brandSettings.fontFamily;
  
  // Resolve exact design/color tokens from theme system
  let colors = getSlideColors(slide, brandSettings);

  // Force strict palette for Option 2 so diagrams render perfectly in dark mode
  if (brandSettings.templateStyle === 'modern_microblog') {
    colors = {
      ...colors,
      background: '#1A1A1A',
      isDark: true,
      headline: '#FFFFFF',
      primaryText: '#FFFFFF',
      highlight: '#7868F0',
      icon: '#7868F0',
      blob: '#181818',
      divider: '#282828'
    };
  }

  const defaultImage = '/aina-profile.jpg';
  const profileImage = customProfilePhoto || defaultImage;

  const displayIndex = (slide.slideNumber || (slideIndex + 1));
  const displayTotal = (slide.totalSlides || totalSlides);

  const handleMouseDownImage = (e) => {
    if (mode !== 'single' || slide.singleImagePlacement !== 'custom_free') return;
    e.preventDefault();
    e.stopPropagation();

    const startMouseX = e.clientX;
    const startMouseY = e.clientY;
    const startFreeX = slide.freeX !== undefined ? slide.freeX : 50;
    const startFreeY = slide.freeY !== undefined ? slide.freeY : 50;

    const canvasEl = e.currentTarget.closest('.slide-canvas');
    let scale = 1;
    if (canvasEl) {
      const rect = canvasEl.getBoundingClientRect();
      scale = rect.width / 1080;
    }

    const handleMouseMove = (moveEvent) => {
      const dx = (moveEvent.clientX - startMouseX) / scale;
      const dy = (moveEvent.clientY - startMouseY) / scale;

      let newX = startFreeX + (dx / 1080) * 100;
      let newY = startFreeY + (dy / 1350) * 100;

      // Alignment snap guides
      if (Math.abs(newX - 50) < 2.5) newX = 50;
      if (Math.abs(newY - 50) < 2.5) newY = 50;

      newX = Math.max(0, Math.min(100, Math.round(newX * 10) / 10));
      newY = Math.max(0, Math.min(100, Math.round(newY * 10) / 10));

      if (onUpdateSlideMultiple && slide.id) {
        onUpdateSlideMultiple(slide.id, { freeX: newX, freeY: newY });
      }
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  return (
    <div className="slide-preview-wrapper" style={{
      '--primary': colors.headline,
      '--background': colors.background,
      '--text': colors.primaryText,
      '--muted': colors.isDark ? 'rgba(244, 233, 226, 0.75)' : 'rgba(36, 26, 23, 0.65)',
      '--accent': colors.highlight,
      '--blob': colors.blob,
      '--border': colors.divider,
    }}>
      {brandSettings.templateStyle === 'modern_microblog' ? (
        <div 
          className={`slide-canvas pdf-layout`} 
          ref={ref} 
          style={{ 
            backgroundColor: colors.background,
            backgroundImage: `linear-gradient(${colors.border || 'rgba(255,255,255,0.05)'} 1px, transparent 1px), linear-gradient(90deg, ${colors.border || 'rgba(255,255,255,0.05)'} 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            padding: '48px 48px 32px 48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            fontFamily: activeFontFamily ? `"${activeFontFamily}", sans-serif` : 'Inter, sans-serif'
          }}
        >
          {/* PDF Layout Header */}
          <div style={{ display: 'flex', alignItems: 'center', width: '100%', zIndex: 2, height: '40px' }}>
            {slideIndex === 0 ? (
              <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginRight: '24px' }}>
                  <img src={profileImage} alt="Profile" style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }} />
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ color: colors.primaryText, fontWeight: 700, fontSize: '20px', lineHeight: 1.1 }}>
                      {brandSettings.brandName || 'Name'}
                    </span>
                    <span style={{ color: colors.muted || '#777777', fontWeight: 500, fontSize: '16px' }}>
                      @{brandSettings.brandHandle || 'handle'}
                    </span>
                  </div>
                </div>
                <div style={{ flex: 1, borderTop: `2px dashed ${colors.border || 'rgba(0,0,0,0.3)'}` }} />
              </div>
            ) : isLastSlide ? (
              <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                <div style={{ flex: 1, borderTop: `2px dashed ${colors.border || 'rgba(0,0,0,0.3)'}` }} />
                <span style={{ color: colors.primaryText, fontWeight: 600, fontSize: '20px', textTransform: 'uppercase', letterSpacing: '2px', margin: '0 24px' }}>
                  {brandSettings.brandName || 'BRAND NAME'}
                </span>
                <div style={{ flex: 1, borderTop: `2px dashed ${colors.border || 'rgba(0,0,0,0.3)'}` }} />
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                <div style={{ flex: 1, borderTop: `2px dashed ${colors.border || 'rgba(0,0,0,0.3)'}` }} />
                <span style={{ color: colors.primaryText, fontWeight: 900, fontSize: '28px', margin: '0 24px' }}>
                  {(slideIndex < 9 ? '0' : '') + (slideIndex)}
                </span>
                <div style={{ width: '40px', borderTop: `2px dashed ${colors.border || 'rgba(0,0,0,0.3)'}` }} />
              </div>
            )}
          </div>

          {/* Main Content Area */}
          <div className="slide-content-area" style={{ flex: 1, display: 'flex', flexDirection: 'column', marginTop: '0px', overflow: 'hidden', minHeight: 0 }}>
            <ModernMicroblogCarouselRenderer 
              slide={slide} 
              colors={colors} 
              titleFontScale={titleFontScale} 
              bodyFontScale={bodyFontScale} 
              activeFontFamily={activeFontFamily} 
              isExporting={isExporting}
            />
          </div>

          {/* PDF Layout Footer */}
          {isLastSlide ? (
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2, paddingBottom: '32px' }}>
              <div style={{ color: colors.green || '#00B860', fontWeight: 700, fontSize: '18px', marginBottom: '32px', textAlign: 'center' }}>
                <span dangerouslySetInnerHTML={renderRichText(slide.takeaway || slide.content || 'Follow me for more updates.', colors.highlight, colors.background, colors.isDark)} />
              </div>
              <div style={{ backgroundColor: colors.highlight, color: colors.background, padding: '12px 32px', borderRadius: '40px', fontWeight: 600, fontSize: '18px' }}>
                {brandSettings.brandName || 'Name'} | {brandSettings.footerText || 'Title'}
              </div>
            </div>
          ) : (
            <div style={{ width: '100%', display: 'flex', justifyContent: 'center', zIndex: 2, paddingBottom: '32px' }}>
              <div style={{ 
                width: '85%', height: '56px', 
                borderRadius: '28px', 
                display: 'flex', 
                backgroundColor: colors.highlight,
                position: 'relative'
              }}>
                <div style={{ 
                  position: 'absolute', right: '0', top: '0', bottom: '0',
                  width: '140px', 
                  backgroundColor: '#FFFFFF', 
                  borderRadius: '28px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#000000', fontWeight: 900, fontSize: '18px', letterSpacing: '2px',
                  boxShadow: '0 0 10px rgba(0,0,0,0.1)'
                }}>
                  SWIPE
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div 
          className={`slide-canvas ${colors.isDark ? 'is-dark' : ''}`} 
          ref={ref} 
          style={{ backgroundColor: colors.background }}
        >
          {/* Subtle Decorative Geometric Blob Shape (Bottom-Right) */}
        {slide.showBlob !== false && (() => {
          const blobScale = (slide.blobSize ?? 100) / 100;
          const baseSize = 650;
          const blobPx = Math.round(baseSize * blobScale);
          const offsetPx = Math.round(-220 * blobScale);
          return (
            <div 
              className="decorative-blob" 
              style={{ 
                backgroundColor: colors.blob,
                width: `${blobPx}px`,
                height: `${blobPx}px`,
                bottom: `${offsetPx}px`,
                right: `${offsetPx}px`
              }} 
            />
          );
        })()}

        {/* Top Horizontal Decorative Line (Exact match for Option 2) */}
        {mode === 'carousel' && (
          <svg style={{ position: 'absolute', top: '88px', left: 0, width: '100%', height: '4px', pointerEvents: 'none', zIndex: 0 }}>
            <line x1="0" y1="2" x2="1080" y2="2" stroke={colors.isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.2)'} strokeWidth="2.5" strokeDasharray="3 8" strokeLinecap="round" />
          </svg>
        )}

        {/* Side Decorative Connector Lines (Technical Style) */}
        {slide.type !== 'cover' && (() => {
          const l1x = slide.decoLine1X !== undefined ? slide.decoLine1X : 880;
          const l1y = slide.decoLine1Y !== undefined ? slide.decoLine1Y : 250;
          const l1z = slide.decoLine1Z !== undefined ? slide.decoLine1Z : 0;
          return (
            <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: l1z, overflow: 'visible' }}>
              <path 
                d={`M 1080 ${l1y - 80} L ${l1x + 32} ${l1y - 80} A 8 8 0 0 0 ${l1x + 24} ${l1y - 72} L ${l1x + 24} ${l1y - 8} A 8 8 0 0 1 ${l1x + 16} ${l1y} L ${l1x} ${l1y}`} 
                fill="none" 
                stroke={colors.isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.15)'} 
                strokeWidth="1.5" 
                strokeDasharray="2 6" 
                strokeLinecap="round"
              />
              <circle cx={l1x} cy={l1y} r="3.5" fill={colors.isDark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.4)'} />
            </svg>
          );
        })()}

        {/* Top Right Slide Counter Badge (Exact match for Option 2) */}
        {mode === 'carousel' && (
          <div style={{
            position: 'absolute',
            top: '71px',
            right: '80px',
            color: colors.primaryText,
            fontFamily: activeFontFamily ? `"${activeFontFamily}", sans-serif` : 'Inter, sans-serif',
            fontWeight: 800,
            fontSize: '28px',
            backgroundColor: colors.background, /* matching the slide background to cut the line */
            padding: '0 18px',
            zIndex: 10,
            letterSpacing: '0.02em'
          }}>
            {String(displayIndex).padStart(2, '0')}
          </div>
        )}

        {/* Header with Profile Photo & Handle */}
        <div className="slide-header">
          <img src={profileImage} alt={brandSettings.brandName} className="profile-img" style={{ borderColor: colors.headline }} />
          <div className="handle" style={{ color: colors.smallLabel }}>
            @{brandSettings.brandHandle.replace('@', '')}
          </div>
        </div>

        {/* Slide Content Body Area */}
        <div className="slide-content-area">
          {mode === 'single' ? (
            <SingleImageRenderer 
              slide={slide} 
              colors={colors} 
              titleFontScale={titleFontScale} 
              bodyFontScale={bodyFontScale} 
              activeFontFamily={activeFontFamily} 
              handleMouseDownImage={handleMouseDownImage} 
              isExporting={isExporting}
            />
          ) : (
            <CarouselSlideRenderer 
              slide={slide} 
              colors={colors} 
              titleFontScale={titleFontScale} 
              bodyFontScale={bodyFontScale} 
              activeFontFamily={activeFontFamily} 
              isExporting={isExporting}
            />
          )}
        </div>

        {/* Clean Editorial Footer */}
        <div className="footer-signature" style={{ borderColor: colors.divider }}>
          <div>
            {brandSettings.brandName && (
              <strong style={{ color: colors.headline, fontWeight: 700 }}>{brandSettings.brandName}</strong> 
            )}
            {brandSettings.brandName && brandSettings.footerText && (
              <span style={{ color: colors.primaryText, opacity: 0.6, margin: '0 8px' }}>•</span> 
            )}
            {brandSettings.footerText && (
              <span style={{ color: colors.primaryText, opacity: 0.6 }}>{brandSettings.footerText}</span>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: colors.primaryText, opacity: 0.6 }}>
            <span>{brandSettings.linkedinLink || `linkedin.com/in/${brandSettings.brandHandle.replace('@', '')}`}</span>
            <Sparkles size={24} color={colors.icon} style={{ flexShrink: 0 }} />
          </div>
        </div>

        {/* Swipe Arrow Indicator */}
        {mode === 'carousel' && !isLastSlide && (
          <div className="swipe-indicator" style={{ backgroundColor: colors.icon, color: colors.background }}>
            <ArrowRight size={32} strokeWidth={2.5} />
          </div>
        )}
      </div>
      )}
    </div>
  );
});

export default SlidePreview;



