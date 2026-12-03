import React, { useEffect, useRef, useState } from 'react';

const CDNS = [
  'https://unpkg.com/mermaid@11/dist/mermaid.min.js',
  'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/mermaid/10.9.0/mermaid.min.js'
];

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (window.mermaid) return resolve(window.mermaid);
      existing.addEventListener('load', () => resolve(window.mermaid));
      existing.addEventListener('error', () => reject(new Error(`Failed ${src}`)));
      return;
    }

    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => resolve(window.mermaid);
    script.onerror = () => reject(new Error(`Failed ${src}`));
    document.head.appendChild(script);
  });
}

async function getMermaidInstance() {
  if (typeof window === 'undefined') return null;
  if (window.mermaid) return window.mermaid;

  if (window._mermaidLoadingPromise) {
    return window._mermaidLoadingPromise;
  }

  window._mermaidLoadingPromise = (async () => {
    for (const cdn of CDNS) {
      try {
        const m = await loadScript(cdn);
        if (m) return m;
      } catch (err) {
        console.warn(`CDN failed: ${cdn}, trying next...`);
      }
    }
    return null;
  })();

  return window._mermaidLoadingPromise;
}

// Fallback Native SVG Parser if CDN is offline
function renderNativeFallbackSvg(code, colors) {
  const lines = (code || '').split('\n').filter(l => l.trim().length > 0 && !l.trim().startsWith('graph') && !l.trim().startsWith('sequenceDiagram') && !l.trim().startsWith('autonumber'));
  
  const nodesMap = new Map();
  const connections = [];

  lines.forEach(line => {
    const parts = line.split(/-->|->>/);
    if (parts.length >= 2) {
      for (let i = 0; i < parts.length - 1; i++) {
        const fromRaw = parts[i].trim();
        const toRaw = parts[i+1].trim();

        let fromId = fromRaw;
        let fromLabel = fromRaw;
        const fromMatch = fromRaw.match(/^(.*?)\[(.*?)\]$/);
        if (fromMatch) {
            fromId = fromMatch[1].trim();
            fromLabel = fromMatch[2].trim();
            nodesMap.set(fromId, fromLabel);
        } else if (nodesMap.has(fromId)) {
            fromLabel = nodesMap.get(fromId);
        } else {
            nodesMap.set(fromId, fromLabel);
        }

        let toId = toRaw;
        let toLabel = toRaw;
        const toMatch = toRaw.match(/^(.*?)\[(.*?)\]$/);
        if (toMatch) {
            toId = toMatch[1].trim();
            toLabel = toMatch[2].trim();
            nodesMap.set(toId, toLabel);
        } else if (nodesMap.has(toId)) {
            toLabel = nodesMap.get(toId);
        } else {
            nodesMap.set(toId, toLabel);
        }

        if (fromLabel && toLabel) {
          connections.push({ from: fromLabel, to: toLabel });
        }
      }
    }
  });

  const nodeArray = Array.from(nodesMap.keys());
  if (nodeArray.length === 0) {
    nodeArray.push('Inbound Lead', 'n8n Automation', 'CRM & DB Sync', 'Sales Action');
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', width: '100%', margin: '16px 0' }}>
      {nodeArray.map((label, idx) => (
        <React.Fragment key={idx}>
          <div style={{
            padding: '12px 24px',
            borderRadius: '100px',
            backgroundColor: colors?.isDark ? 'rgba(255,255,255,0.1)' : 'rgba(36,26,23,0.05)',
            border: `2px solid ${colors?.headline || '#4D0710'}`,
            color: colors?.primaryText || '#241A17',
            fontSize: '22px',
            fontWeight: '700',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
          }}>
            {label}
          </div>
          {idx < nodeArray.length - 1 && (
            <div style={{ fontSize: '22px', fontWeight: 'bold', color: colors?.icon || '#4D0710', margin: '-4px 0' }}>↓</div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

export default function MermaidDiagram({ code, colors }) {
  const [svgContent, setSvgContent] = useState('');
  const [renderError, setRenderError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [useFallback, setUseFallback] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    const renderId = `mermaid-${Math.floor(Math.random() * 1000000)}`;

    const timer = setTimeout(() => {
      if (isMounted && isLoading) {
        setUseFallback(true);
        setIsLoading(false);
      }
    }, 10000);

    async function loadAndRender() {
      setIsLoading(true);
      setUseFallback(false);
      try {
        const mermaid = await getMermaidInstance();

        if (!mermaid) {
          if (isMounted) {
            setUseFallback(true);
            setIsLoading(false);
          }
          return;
        }

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: 'loose',
          theme: 'base',
          themeVariables: {
            fontFamily: 'DM Sans, sans-serif',
            fontSize: '20px',
            primaryColor: colors?.isDark ? '#3D1418' : '#FAF6F0',
            primaryTextColor: colors?.primaryText || '#241A17',
            primaryBorderColor: colors?.headline || '#4D0710',
            lineColor: colors?.headline || '#4D0710',
            secondaryColor: colors?.highlight || '#4D0710',
            tertiaryColor: colors?.background || '#F4E9E2',
            edgeLabelBackground: colors?.background || '#F4E9E2',
            nodeBorder: colors?.headline || '#4D0710',
            clusterBkg: colors?.isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
            clusterBorder: colors?.divider || '#4D0710'
          }
        });

        const cleanCode = (code || 'graph TD\n  A[WhatsApp] --> B[n8n]\n  B --> C[CRM]\n  B --> D[Database]\n  B --> E[ERP]\n  C --> F[Human Team]\n  D --> F\n  E --> F').trim();

        const { svg } = await mermaid.render(renderId, cleanCode);
        if (isMounted) {
          clearTimeout(timer);
          setSvgContent(svg);
          setRenderError(null);
          setIsLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          clearTimeout(timer);
          console.warn("Mermaid render fallback triggered:", err);
          setUseFallback(true);
          setIsLoading(false);
        }
      }
    }

    loadAndRender();

    return () => {
      isMounted = false;
      clearTimeout(timer);
      const element = document.getElementById(renderId);
      if (element) element.remove();
    };
  }, [code, colors]);

  if (useFallback) {
    return renderNativeFallbackSvg(code, colors);
  }

  if (isLoading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center', color: colors?.primaryText || '#333', fontSize: '20px', opacity: 0.7 }}>
        ⏳ Rendering Diagram...
      </div>
    );
  }

  if (renderError) {
    return renderNativeFallbackSvg(code, colors);
  }

  return (
    <div 
      ref={containerRef}
      className="mermaid-svg-container"
      style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: '20px 0',
        overflow: 'visible'
      }}
      dangerouslySetInnerHTML={{ __html: svgContent }}
    />
  );
}
