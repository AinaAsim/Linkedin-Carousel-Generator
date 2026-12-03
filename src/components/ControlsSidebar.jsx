import React, { useState, useEffect } from 'react';
import { Type, Image as ImageIcon, Plus, Trash2, Sliders, Wand2, User, Key, RotateCcw } from 'lucide-react';
import { SLIDE_THEMES, THEME_PALETTES, getSlideColors } from '../theme/colorSystem';
import IconPicker from './IconPicker';
import './ControlsSidebar.css';

export const getSmartIconForLabel = (label) => {
  if (!label) return 'Zap';
  const lower = label.toLowerCase().trim();

  // Invoices, POs, Bills, Records, Supply Chain, Accounting
  if (lower.includes('invoice') || lower.includes('bill') || lower.includes('receipt') || lower.includes('po') || lower.includes('purchase') || lower.includes('grn') || lower.includes('order')) return 'FileText';
  if (lower.includes('missing') || lower.includes('lost') || lower.includes('drop') || lower.includes('absent')) return 'AlertTriangle';
  if (lower.includes('duplicate') || lower.includes('copy') || lower.includes('repeat')) return 'Copy';
  if (lower.includes('mismatch') || lower.includes('conflict') || lower.includes('inconsistent') || lower.includes('discrepancy')) return 'GitCompare';
  if (lower.includes('delivery') || lower.includes('ship') || lower.includes('transit') || lower.includes('dispatch') || lower.includes('freight')) return 'Truck';
  if (lower.includes('vendor') || lower.includes('supplier') || lower.includes('partner') || lower.includes('merchant')) return 'Users';
  if (lower.includes('extract') || lower.includes('scan') || lower.includes('parse') || lower.includes('read') || lower.includes('ocr')) return 'Search';
  if (lower.includes('match') || lower.includes('compare') || lower.includes('reconcile')) return 'GitCompare';
  if (lower.includes('verify') || lower.includes('check') || lower.includes('audit')) return 'ShieldCheck';
  if (lower.includes('validate') || lower.includes('validation')) return 'CheckCircle2';
  if (lower.includes('approve') || lower.includes('approval') || lower.includes('sign') || lower.includes('authorize')) return 'UserCheck';
  if (lower.includes('oracle') || lower.includes('db') || lower.includes('database') || lower.includes('sql') || lower.includes('supabase') || lower.includes('postgres') || lower.includes('record')) return 'Database';

  // Messaging & Comms
  if (lower.includes('whatsapp') || lower.includes('chat') || lower.includes('message')) return 'MessageSquare';
  if (lower.includes('mail') || lower.includes('email') || lower.includes('gmail') || lower.includes('outreach')) return 'Mail';
  if (lower.includes('phone') || lower.includes('call')) return 'Phone';

  // Systems & Automation
  if (lower.includes('n8n') || lower.includes('auto') || lower.includes('workflow') || lower.includes('pipeline') || lower.includes('trigger')) return 'Workflow';
  if (lower.includes('crm') || lower.includes('odoo') || lower.includes('hubspot') || lower.includes('salesforce') || lower.includes('erp')) return 'Layers';
  if (lower.includes('api') || lower.includes('webhook') || lower.includes('http') || lower.includes('url') || lower.includes('web')) return 'Globe';
  if (lower.includes('code') || lower.includes('script') || lower.includes('dev')) return 'Code';

  // AI & Tech
  if (lower.includes('ai') || lower.includes('llm') || lower.includes('gpt') || lower.includes('gemini') || lower.includes('claude') || lower.includes('smart') || lower.includes('bot')) return 'Sparkles';
  if (lower.includes('metric') || lower.includes('chart') || lower.includes('result') || lower.includes('analytics') || lower.includes('growth')) return 'TrendingUp';

  // People & Finance
  if (lower.includes('user') || lower.includes('human') || lower.includes('client') || lower.includes('team') || lower.includes('customer') || lower.includes('lead')) return 'Users';
  if (lower.includes('pay') || lower.includes('stripe') || lower.includes('money') || lower.includes('amount') || lower.includes('cost') || lower.includes('price') || lower.includes('revenue')) return 'DollarSign';
  if (lower.includes('time') || lower.includes('clock') || lower.includes('delay') || lower.includes('speed') || lower.includes('slow') || lower.includes('late')) return 'Clock';

  return 'Zap';
};

export default function ControlsSidebar({
  slides, setSlides, activeSlideIndex, setActiveSlideIndex, mode, setMode, singleSlideState, brandSettings, updateBrandSetting, applyPreset, 
  customProfilePhoto, setCustomProfilePhoto, onUpdateSlide, onUpdateSlideMultiple, onApplyThemeToAllSlides, onAddSlide, onDeleteSlide
}) {
  const activeSlide = mode === 'single' ? (singleSlideState || slides[0]) : slides[activeSlideIndex];
  const [rawText, setRawText] = useState('');
  const [bulkFlowText, setBulkFlowText] = useState('');
  const [bulkListText, setBulkListText] = useState('');
  const [masterScriptText, setMasterScriptText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [apiProvider, setApiProvider] = useState(() => localStorage.getItem('carouselApiProvider') || 'openai');
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('carouselApiKey') || '');

  const handleParseFullScript = (inputText) => {
    const text = inputText !== undefined ? inputText : masterScriptText;
    if (!text || !text.trim()) return;

    // Split script into slide blocks based on "Slide 1", "Slide 2", etc.
    const rawBlocks = text.split(/(?=Slide\s+\d+)/i).filter(b => b.trim() !== '');

    if (rawBlocks.length === 0) return;

    const newSlides = rawBlocks.map((block, idx) => {
      const lines = block.split('\n').map(l => l.trim()).filter(l => l !== '');
      const headerLine = lines[0] || '';

      // Determine slide type
      let type = 'content';
      const headerLower = headerLine.toLowerCase();
      if (headerLower.includes('cover')) type = 'cover';
      else if (headerLower.includes('icon list')) type = 'icon_list';
      else if (headerLower.includes('checklist')) type = 'checklist';
      else if (headerLower.includes('key result') || headerLower.includes('dark')) type = 'dark_results';
      else if (headerLower.includes('takeaway') || headerLower.includes('cta')) type = 'takeaway';
      else if (headerLower.includes('flow') || headerLower.includes('diagram')) type = 'flow';
      else if (headerLower.includes('timeline') || headerLower.includes('process')) type = 'timeline';
      else if (headerLower.includes('tools')) type = 'tools';
      else if (headerLower.includes('comparison') || headerLower.includes('do')) type = 'comparison';
      else if (idx === 0) type = 'cover';

      // Extract Category / Tag
      let categoryTag = '';
      const catMatch = block.match(/(?:Category|Tag):\s*(.*)/i);
      if (catMatch) {
        categoryTag = catMatch[1].trim();
      }

      // Extract Subtitle
      let subtitle = '';
      const subMatch = block.match(/Subtitle:\s*\n?\s*([\s\S]*?)(?=\n\s*(?:Headline|Title|Items|Checklist|Category|Slide|$))/i);
      if (subMatch) {
        subtitle = subMatch[1].trim();
      }

      // Extract Headline / Title
      let title = '';
      const headlineMatch = block.match(/(?:Headline|Title):\s*\n?\s*([\s\S]*?)(?=\n\s*(?:Items|Checklist|Subtitle|Category|Slide|$))/i);
      if (headlineMatch) {
        title = headlineMatch[1].trim();
      } else {
        // If no explicit "Headline:" label, look for non-label lines
        const nonLabelLines = lines.filter(l => 
          !/^Slide\s+\d+/i.test(l) &&
          !/^Category:/i.test(l) &&
          !/^Tag:/i.test(l) &&
          !/^Subtitle:/i.test(l) &&
          !/^Headline:/i.test(l) &&
          !/^Title:/i.test(l) &&
          !/^Items:/i.test(l) &&
          !/^Checklist:/i.test(l) &&
          !/^Points:/i.test(l)
        );
        if (nonLabelLines.length > 0) {
          title = nonLabelLines.join('\n\n');
        }
      }

      // Extract Items / Checklist
      const items = [];
      const itemsMatch = block.match(/(?:Items|Checklist|Points|Steps):\s*\n?\s*([\s\S]*?)(?=\n\s*(?:Slide|$))/i);
      if (itemsMatch) {
        const itemLines = itemsMatch[1].split('\n').map(l => l.replace(/^[-*•\d+.]\s*/, '').trim()).filter(l => l !== '');
        itemLines.forEach(itemLabel => {
          items.push({
            label: itemLabel,
            icon: getSmartIconForLabel(itemLabel)
          });
        });
      }

      // Extract explicit Content / Body if provided
      let contentStr = '';
      const contentMatch = block.match(/(?:Content|Body):\s*\n?\s*([\s\S]*?)(?=\n\s*(?:Slide|$))/i);
      if (contentMatch) {
        contentStr = contentMatch[1].trim();
      }

      // Theme & Color Token Palette assignment
      let themeKey = 'cream';
      if (type === 'cover' || type === 'dark_results' || type === 'cta' || headerLower.includes('dark') || idx === 0 || idx === rawBlocks.length - 1) {
        themeKey = 'burgundy';
      } else {
        const lightThemes = ['sand', 'cream', 'dusty_pink'];
        themeKey = lightThemes[(idx - 1) % lightThemes.length];
      }

      return {
        id: `slide-${idx + 1}-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        type: type,
        categoryTag: categoryTag,
        title: title,
        subtitle: subtitle,
        content: contentStr,
        items: items,
        checklistItems: items.map(i => i.label),
        themeKey: themeKey,
        theme: themeKey,
        slideNumber: idx + 1,
        totalSlides: rawBlocks.length,
        globalIconSize: 100,
        showDivider: true
      };
    });

    if (newSlides.length > 0) {
      setSlides(newSlides);
      setActiveSlideIndex(0);
    }
  };

  const handleParseBulkListItems = (inputText) => {
    const text = inputText !== undefined ? inputText : bulkListText;
    if (!text || !text.trim()) return;

    const rawLines = text.split('\n');
    const cleanLines = rawLines
      .map(l => l.replace(/^[-*•\d+.]\s*/, '').trim())
      .filter(l => l !== '');

    if (cleanLines.length === 0) return;

    if (activeSlide.type === 'tools') {
      const newTools = cleanLines.map(line => {
        const parts = line.split(/[-:–—]/);
        const name = parts[0].trim();
        const desc = parts.length > 1 ? parts.slice(1).join('-').trim() : 'Tool details';
        return {
          name,
          description: desc,
          icon: getSmartIconForLabel(name)
        };
      });
      onUpdateSlide(activeSlide.id, 'toolsList', newTools);
    } else if (activeSlide.type === 'timeline') {
      const newSteps = cleanLines.map(line => ({
        label: line,
        iconSize: 26
      }));
      onUpdateSlide(activeSlide.id, 'items', newSteps);
    } else {
      // checklist, icon_list, dark_results, etc.
      const newItems = cleanLines.map(line => ({
        label: line,
        icon: getSmartIconForLabel(line),
        iconSize: activeSlide.type === 'checklist' ? 28 : 30
      }));
      if (onUpdateSlideMultiple) {
        onUpdateSlideMultiple(activeSlide.id, {
          items: newItems,
          checklistItems: cleanLines
        });
      } else {
        onUpdateSlide(activeSlide.id, 'items', newItems);
        onUpdateSlide(activeSlide.id, 'checklistItems', cleanLines);
      }
    }
  };

  const handleParseBulkFlowText = (inputText) => {
    const text = inputText !== undefined ? inputText : bulkFlowText;
    if (!text || !text.trim()) return;

    const rawLines = text.split('\n');
    const flowStages = [];
    const flowNodes = [];

    rawLines.forEach(line => {
      let trimmed = line.trim();
      if (!trimmed) return;

      // Filter out ASCII box-drawing lines like ┌───────────────┐
      if (/^[┌┐└┘├┤┬┴┼─│═║\s\-\+\|]+$/.test(trimmed)) return;

      // Filter out standalone arrow lines like ↓ or ↓    ↓ or ->
      if (/^[↓→=>\|\s\-]+$/.test(trimmed)) return;

      // Remove leading/trailing arrows or bullets if present
      trimmed = trimmed.replace(/^[-*•↓→=>|]+\s*/, '').replace(/\s*[-*•↓→=>|]+$/, '');

      // Check if line contains multiple columns/branches separated by 2+ spaces, tabs, or ||
      const subParts = trimmed
        .split(/\s{2,}|\t|\|\|/)
        .map(p => p.trim())
        .filter(p => p !== '' && !/^[↓→=>|]+$/.test(p));

      if (subParts.length > 0) {
        const stageNodes = subParts.map(label => {
          const nodeObj = {
            label: label,
            icon: getSmartIconForLabel(label)
          };
          flowNodes.push(nodeObj);
          return nodeObj;
        });

        flowStages.push({
          title: flowStages.length === 0 ? 'Input / Trigger' : (flowStages.length === 1 ? 'Process' : `Stage ${flowStages.length + 1}`),
          nodes: stageNodes
        });
      }
    });

    if (flowNodes.length === 0) return;

    // Generate Mermaid graph code dynamically
    const nodeLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const mermaidLines = ['graph TD'];
    
    let globalNodeIdx = 0;
    const stageLetterMap = flowStages.map(stage => {
      return stage.nodes.map(node => {
        const letter = globalNodeIdx < 26 ? nodeLetters[globalNodeIdx] : `N${globalNodeIdx}`;
        globalNodeIdx++;
        mermaidLines.push(`  ${letter}[${node.label}]`);
        return { letter, label: node.label };
      });
    });

    for (let s = 0; s < stageLetterMap.length - 1; s++) {
      const currentStageNodes = stageLetterMap[s];
      const nextStageNodes = stageLetterMap[s + 1];

      if (currentStageNodes.length === 1 && nextStageNodes.length > 1) {
        // 1 to N branch split
        const src = currentStageNodes[0].letter;
        nextStageNodes.forEach(target => {
          mermaidLines.push(`  ${src} --> ${target.letter}`);
        });
      } else if (currentStageNodes.length > 1 && nextStageNodes.length === currentStageNodes.length) {
        // Direct parallel connection
        currentStageNodes.forEach((src, idx) => {
          const target = nextStageNodes[idx];
          mermaidLines.push(`  ${src.letter} --> ${target.letter}`);
        });
      } else {
        // Connection across stages
        currentStageNodes.forEach(src => {
          nextStageNodes.forEach(target => {
            mermaidLines.push(`  ${src.letter} --> ${target.letter}`);
          });
        });
      }
    }

    const mermaidCode = mermaidLines.join('\n');

    if (onUpdateSlideMultiple) {
      onUpdateSlideMultiple(activeSlide.id, {
        flowNodes: flowNodes,
        flowStages: flowStages,
        mermaidCode: mermaidCode
      });
    } else {
      onUpdateSlide(activeSlide.id, 'flowNodes', flowNodes);
      onUpdateSlide(activeSlide.id, 'flowStages', flowStages);
      onUpdateSlide(activeSlide.id, 'mermaidCode', mermaidCode);
    }
  };

  useEffect(() => {
    localStorage.setItem('carouselApiKey', apiKey);
    localStorage.setItem('carouselApiProvider', apiProvider);
  }, [apiKey, apiProvider]);

  const handleGenerate = async () => {
    if (!apiKey) {
      alert("Please enter an API Key first!");
      return;
    }
    if (!rawText.trim()) {
      alert("Please enter a topic or raw content first!");
      return;
    }
    
    setIsGenerating(true);
    
    try {
      let aiContent = '';
      const systemPrompt = `You are an expert LinkedIn ghostwriter. Create a highly engaging Carousel based on the user's topic. 
Return ONLY a valid JSON array of slide objects. Do not include markdown formatting or backticks.
Schema: [{ "type": "cover" | "content" | "bridge" | "comparison" | "tools" | "cta", "title": "string", "content": "string", "contentLeft": "string", "contentRight": "string", "isBulletList": boolean, "toolsList": [{ "name": "string", "description": "string", "imageUrl": "string" }] }]
Create EXACTLY this structure:
1. Cover slide: "type": "cover" (strong hook / title).
2. Middle slides: Use "type": "content" OR "type": "comparison" (Use comparison when contrasting 'Do this vs Dont do this') OR "type": "tools" (Use tools when listing tech stacks or software used).
3. Bridge slide: "type": "bridge" (1 summary sentence + 1 question to invite thought/comments).
4. Last slide: "type": "cta" (single clear CTA, like asking them to follow, comment, save, or share).`;

      if (apiProvider === 'openai' || apiProvider === 'openrouter') {
        const baseUrl = apiProvider === 'openai' 
          ? "https://api.openai.com/v1/chat/completions" 
          : "https://openrouter.ai/api/v1/chat/completions";
          
        const model = apiProvider === 'openai' ? 'gpt-4o-mini' : 'openai/gpt-4o-mini';

        const response = await fetch(baseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: model,
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: rawText }
            ]
          })
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error?.message || "API request failed. Check your API key.");
        }
        
        const data = await response.json();
        aiContent = data.choices[0].message.content;
      } 
      else if (apiProvider === 'gemini') {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `${systemPrompt}\n\nUser Topic: ${rawText}` }] }]
          })
        });

        if (!response.ok) throw new Error("Gemini API request failed. Check your API key.");
        
        const data = await response.json();
        aiContent = data.candidates[0].content.parts[0].text;
      }

      const cleanContent = aiContent.replace(/```json/g, '').replace(/```/g, '').trim();
      
      const newSlidesData = JSON.parse(cleanContent);
      
      const newSlides = newSlidesData.map((s, index) => ({
        id: Date.now().toString() + index,
        type: s.type || 'content',
        title: s.title || '',
        content: s.content || '',
        contentLeft: s.contentLeft || '',
        contentRight: s.contentRight || '',
        isBulletList: s.isBulletList || false,
        toolsList: s.toolsList || [],
        imageUrl: ''
      }));
      
      setSlides(newSlides);
      setActiveSlideIndex(0);
      setMode('carousel');
    } catch (err) {
      console.error(err);
      alert("Error generating slides: " + err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleImageUpload = (e, callback) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        callback(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="sidebar-container">

      <div className="sidebar-section">
        <h4>Brand Settings</h4>
        <div className="input-group" style={{ marginBottom: '16px' }}>
          <label style={{ fontWeight: 600, color: 'var(--primary)' }}>Select Visual Style</label>
          <select 
            value={brandSettings.templateStyle === 'modern_microblog' ? 'purple_modern' : 'aina'} 
            onChange={(e) => {
              if (applyPreset) {
                applyPreset(e.target.value);
              }
            }}
            style={{ padding: '8px', borderRadius: '4px', border: '1px solid var(--border)', cursor: 'pointer', backgroundColor: 'var(--surface)' }}
          >
            <option value="aina">Option 1 - Default Nude Editorial</option>
            <option value="purple_modern">Option 2 - Purple Modern Microblog</option>
          </select>
        </div>
        <div className="input-group">
          <label>Brand Name</label>
          <input 
            type="text" 
            value={brandSettings.brandName}
            onChange={(e) => updateBrandSetting('brandName', e.target.value)}
          />
        </div>
        <div className="input-group">
          <label>LinkedIn Handle</label>
          <input 
            type="text" 
            value={brandSettings.brandHandle}
            onChange={(e) => updateBrandSetting('brandHandle', e.target.value)}
          />
        </div>
        <div className="input-group">
          <label>Footer Text / Role</label>
          <input 
            type="text" 
            value={brandSettings.footerText}
            onChange={(e) => updateBrandSetting('footerText', e.target.value)}
          />
        </div>
        <div className="input-group">
          <label>LinkedIn Link Text</label>
          <input 
            type="text" 
            value={brandSettings.linkedinLink || ''}
            onChange={(e) => updateBrandSetting('linkedinLink', e.target.value)}
          />
        </div>
        <div className="input-group" style={{ marginTop: '8px' }}>
          <label>Custom Profile Photo</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <img 
              src={customProfilePhoto || '/aina-profile.jpg'} 
              alt="Profile Avatar" 
              style={{ width: '42px', height: '42px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--primary)' }} 
            />
            <div style={{ flex: 1 }}>
              <input 
                type="file" 
                accept="image/*"
                onChange={(e) => handleImageUpload(e, setCustomProfilePhoto)}
                style={{ padding: '2px', fontSize: '11px', width: '100%' }}
              />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            <input 
              type="text" 
              placeholder="Or paste image URL here..." 
              value={customProfilePhoto === '/aina-profile.jpg' ? '[ Default Profile Photo ]' : customProfilePhoto}
              readOnly={customProfilePhoto === '/aina-profile.jpg'}
              onChange={(e) => setCustomProfilePhoto(e.target.value)}
              style={{ flex: 1, fontSize: '11px', fontStyle: customProfilePhoto === '/aina-profile.jpg' ? 'italic' : 'normal' }}
            />
            {customProfilePhoto !== '/aina-profile.jpg' && (
              <button 
                type="button"
                className="btn-secondary" 
                style={{ padding: '0 8px', fontSize: '10px', whiteSpace: 'nowrap' }} 
                onClick={() => setCustomProfilePhoto('/aina-profile.jpg')}
                title="Reset to default Aina profile photo"
              >
                ↩️ Reset Default
              </button>
            )}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '8px' }}>
          <div className="input-group">
            <label>Primary Dark</label>
            <input type="color" value={brandSettings.colors.primary || '#3D1418'} onChange={(e) => updateBrandSetting('colors.primary', e.target.value)} style={{ padding: 0, height: '36px' }} />
          </div>
          <div className="input-group">
            <label>Accent Blob</label>
            <input type="color" value={brandSettings.colors.accent || '#E4D5C5'} onChange={(e) => updateBrandSetting('colors.accent', e.target.value)} style={{ padding: 0, height: '36px' }} />
          </div>
          <div className="input-group">
            <label>Background</label>
            <input type="color" value={brandSettings.colors.background || '#F4EEE6'} onChange={(e) => updateBrandSetting('colors.background', e.target.value)} style={{ padding: 0, height: '36px' }} />
          </div>
          <div className="input-group">
            <label>Text</label>
            <input type="color" value={brandSettings.colors.text || '#362224'} onChange={(e) => updateBrandSetting('colors.text', e.target.value)} style={{ padding: 0, height: '36px' }} />
          </div>
        </div>
      </div>

      {/* 🚀 Master Full Carousel Script Auto-Fill Section */}
      <div className="sidebar-section" style={{ borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
        <div style={{
          padding: '12px',
          backgroundColor: 'rgba(77, 7, 16, 0.05)',
          borderRadius: '12px',
          border: '1.5px solid var(--primary)',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label style={{ fontSize: '12px', fontWeight: '800', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              🚀 Paste Full Carousel Script (Auto-Fill All Slides)
            </label>
          </div>

          <p style={{ fontSize: '11px', color: 'var(--muted)', margin: 0, lineHeight: 1.3 }}>
            Paste your full script below (with Slide 1, Slide 2, Category, Headline, Items, etc.). It will automatically build and auto-fill all slides with smart icons!
          </p>

          <textarea 
            rows="8"
            placeholder={"Slide 1 — Cover\nCategory: PRODUCTION NOTE\n5 things that quietly break automations.\nSubtitle:\nThe demo works. Production has other plans.\n\nSlide 2 — Icon List\nCategory: 01\nHeadline:\nDuplicate events\nItems:\nSame webhook arrives twice\nSame lead gets created twice..."}
            value={masterScriptText}
            onChange={(e) => setMasterScriptText(e.target.value)}
            style={{
              fontSize: '11px',
              fontFamily: 'monospace',
              padding: '8px',
              borderRadius: '8px',
              border: '1px solid var(--border)',
              lineHeight: '1.3',
              width: '100%',
              boxSizing: 'border-box'
            }}
          />

          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            <button 
              type="button"
              className="btn-primary"
              onClick={() => handleParseFullScript()}
              style={{ flex: 1, padding: '8px 12px', fontSize: '12px' }}
            >
              ✨ Generate All Slides & Auto-Fill Icons
            </button>
            {masterScriptText && (
              <button 
                type="button"
                className="btn-secondary"
                onClick={() => setMasterScriptText('')}
                style={{ padding: '8px 12px', fontSize: '11px', color: '#D9534F' }}
              >
                Clear
              </button>
            )}
          </div>

          {/* Sample Preset Button */}
          <div style={{ marginTop: '4px' }}>
            <button
              type="button"
              className="btn-secondary"
              style={{ fontSize: '10px', padding: '5px 8px', width: '100%', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '4px' }}
              onClick={() => {
                const sampleScript = `Slide 1 — Cover

Category: PRODUCTION NOTE

5 things that quietly break automations.

Subtitle:

The demo works. Production has other plans.

Slide 2 — Icon List

Category: 01

Headline:

Duplicate events

Items:

Same webhook arrives twice
Same lead gets created twice
Same action runs twice

Slide 3 — Icon List

Category: 02

Headline:

Missing data

Items:

Required field is empty
AI receives incomplete context
Downstream system rejects the request

Slide 4 — Icon List

Category: 03

Headline:

API failures

Items:

Timeout
Rate limit
Temporary outage

Slide 5 — Icon List

Category: 04

Headline:

Wrong assumptions

Items:

“This field will always exist.”
“This event will only happen once.”
“The user will follow the expected path.”

Slide 6 — Icon List

Category: 05

Headline:

No human escape hatch

Items:

Low confidence
High-risk action
Unclear business context

Slide 7 — Checklist

Category: PRODUCTION CHECK

Headline:

Before calling an automation production-ready...

Checklist:

Duplicate events handled
API failures handled
Invalid data handled
Retries controlled
Human fallback exists

Slide 8 — Key Results Dark

Category: THE PRINCIPLE

The happy path proves the idea.

The edge cases prove the system.

Slide 9 — Takeaway

Don't just test whether it works.

Test how it fails.`;
                setMasterScriptText(sampleScript);
                handleParseFullScript(sampleScript);
              }}
            >
              ⚡ Load & Auto-Fill Sample Script: "5 Things That Quietly Break Automations"
            </button>
          </div>
        </div>
      </div>

      <div className="sidebar-section" style={{ borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
        <h4>Format</h4>
        <div className="mode-toggle">
          <button className={`mode-btn ${mode === 'single' ? 'active' : ''}`} onClick={() => setMode('single')}>
            <ImageIcon size={16} /> Single Image
          </button>
          <button className={`mode-btn ${mode === 'carousel' ? 'active' : ''}`} onClick={() => setMode('carousel')}>
            <Type size={16} /> Carousel
          </button>
        </div>
      </div>

      <div className="sidebar-section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h4>{mode === 'single' ? 'Single Image Poster Editor' : `Slide ${activeSlideIndex + 1} Editor`}</h4>
          {mode === 'carousel' && (
            <button className="btn-secondary" style={{ padding: '4px 8px', fontSize: '12px' }} onClick={onAddSlide}>
              <Plus size={14} /> Add Slide
            </button>
          )}
        </div>

        {/* Automatic Theme & Background Selector (Placed above Slide Layout Type) */}
        {brandSettings.templateStyle !== 'modern_microblog' && (
        <>
        <div style={{ margin: '14px 0', padding: '14px', backgroundColor: 'var(--grid)', borderRadius: '12px', border: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: 'var(--primary)' }}>Slide Background & Theme</label>
            <button 
              className="btn-secondary" 
              style={{ padding: '3px 8px', fontSize: '11px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              onClick={() => {
                // Clear manual overrides and restore default theme colors
                onUpdateSlide(activeSlide.id, 'overrides', undefined);
                onUpdateSlide(activeSlide.id, 'bgColor', undefined);
                onUpdateSlide(activeSlide.id, 'titleColor', undefined);
                onUpdateSlide(activeSlide.id, 'textColor', undefined);
                onUpdateSlide(activeSlide.id, 'accentColor', undefined);
              }}
              title="Restore automatic theme default colors"
            >
              <RotateCcw size={12} /> Reset Theme
            </button>
          </div>

          <div style={{ marginBottom: '12px' }}>
            <label style={{ fontSize: '11px', fontWeight: '600', opacity: 0.85, display: 'block', marginBottom: '8px' }}>
              Background Color Swatches:
            </label>

            {Object.values(THEME_PALETTES).map((palette, paletteIndex) => (
              <div key={palette.id} style={{ marginBottom: paletteIndex === 0 ? '12px' : '0' }}>
                <div style={{ fontSize: '10px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--muted)', marginBottom: '6px' }}>
                  {palette.name}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  {palette.themes.map((themeId) => {
                    const theme = SLIDE_THEMES[themeId];
                    if (!theme) return null;

                    const currentColors = getSlideColors(activeSlide, brandSettings);
                    const hasCustomBg = Boolean(activeSlide.overrides?.background || activeSlide.bgColor);
                    const isSelected = !hasCustomBg && currentColors.themeKey === theme.id;

                    return (
                      <button
                        key={theme.id}
                        title={`Theme: ${theme.name} (${theme.background})`}
                        onClick={() => {
                          const currentOverrides = { ...(activeSlide.overrides || {}) };
                          delete currentOverrides.background;
                          const cleanOverrides = Object.keys(currentOverrides).length > 0 ? currentOverrides : undefined;

                          if (onUpdateSlideMultiple) {
                            onUpdateSlideMultiple(activeSlide.id, {
                              themeKey: theme.id,
                              bgColor: undefined,
                              overrides: cleanOverrides,
                              titleColor: undefined,
                              textColor: undefined,
                              accentColor: undefined
                            });
                          } else {
                            onUpdateSlide(activeSlide.id, 'themeKey', theme.id);
                            onUpdateSlide(activeSlide.id, 'bgColor', undefined);
                            onUpdateSlide(activeSlide.id, 'overrides', cleanOverrides);
                          }
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '8px 10px',
                          borderRadius: '8px',
                          backgroundColor: theme.background,
                          color: theme.primaryText,
                          border: isSelected ? '2.5px solid var(--primary)' : '1px solid rgba(0,0,0,0.18)',
                          cursor: 'pointer',
                          fontWeight: '600',
                          fontSize: '11px',
                          textAlign: 'left',
                          boxShadow: isSelected ? '0 3px 8px rgba(0,0,0,0.15)' : 'none',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: theme.blob || theme.highlight, border: '1px solid rgba(255,255,255,0.4)', flexShrink: 0 }} />
                        <span>{theme.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

            {/* Custom Background Color Input (Hex Code / Number or Color Picker) */}
            <div style={{ marginTop: '12px', padding: '8px', backgroundColor: 'rgba(0,0,0,0.03)', borderRadius: '8px', border: '1px dashed var(--border)' }}>
              <label style={{ fontSize: '11px', fontWeight: '600', opacity: 0.85, display: 'block', marginBottom: '6px' }}>
                Custom Background Color (Hex Code / Number):
              </label>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <input 
                  type="color" 
                  value={(() => {
                    const bg = getSlideColors(activeSlide, brandSettings).background;
                    return (bg && bg.startsWith('#') && bg.length === 7) ? bg : '#DFCAB7';
                  })()} 
                  onChange={(e) => {
                    const newBg = e.target.value;
                    const currentOverrides = activeSlide.overrides || {};
                    onUpdateSlide(activeSlide.id, 'overrides', {
                      ...currentOverrides,
                      background: newBg
                    });
                  }} 
                  style={{ padding: 0, height: '34px', width: '40px', cursor: 'pointer', flexShrink: 0, borderRadius: '6px', border: '1px solid var(--border)' }}
                  title="Pick custom color"
                />
                <input 
                  type="text" 
                  placeholder="#DFCAB7 or hex number..." 
                  value={activeSlide.overrides?.background || activeSlide.bgColor || ''} 
                  onChange={(e) => {
                    let val = e.target.value;
                    const currentOverrides = activeSlide.overrides || {};
                    onUpdateSlide(activeSlide.id, 'overrides', {
                      ...currentOverrides,
                      background: val ? val : undefined
                    });
                  }}
                  style={{ flex: 1, height: '34px', padding: '6px 10px', fontSize: '12px', borderRadius: '6px', border: '1px solid var(--border)' }}
                />
                {(activeSlide.overrides?.background || activeSlide.bgColor) && (
                  <button 
                    type="button"
                    className="btn-secondary" 
                    style={{ padding: '0 8px', height: '34px', fontSize: '11px', color: 'var(--muted)' }}
                    onClick={() => {
                      const currentOverrides = { ...(activeSlide.overrides || {}) };
                      delete currentOverrides.background;
                      const cleanOverrides = Object.keys(currentOverrides).length > 0 ? currentOverrides : undefined;
                      if (onUpdateSlideMultiple) {
                        onUpdateSlideMultiple(activeSlide.id, {
                          bgColor: undefined,
                          overrides: cleanOverrides
                        });
                      } else {
                        onUpdateSlide(activeSlide.id, 'bgColor', undefined);
                        onUpdateSlide(activeSlide.id, 'overrides', cleanOverrides);
                      }
                    }}
                    title="Clear custom background color"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Show Decorative Background Blob */}
            <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px dashed var(--border)' }}>
                <label style={{ fontSize: '11px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--primary)' }}>
                  <input 
                    type="checkbox" 
                    checked={activeSlide.showBlob !== undefined ? activeSlide.showBlob : true}
                    onChange={(e) => onUpdateSlide(activeSlide.id, 'showBlob', e.target.checked)}
                  />
                  Show Decorative Background Blob
                </label>

              {(activeSlide.showBlob !== false) && (
                <div style={{ marginTop: '10px', paddingLeft: '4px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {/* Blob Size Slider */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', fontWeight: '600', color: 'var(--primary)', marginBottom: '4px' }}>
                      <span>Blob Size:</span>
                      <span style={{ fontWeight: 'bold', color: 'var(--accent)' }}>{activeSlide.blobSize ?? 100}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="20" 
                      max="250" 
                      step="5"
                      value={activeSlide.blobSize ?? 100}
                      onChange={(e) => onUpdateSlide(activeSlide.id, 'blobSize', parseInt(e.target.value, 10))}
                      style={{ width: '100%', cursor: 'pointer' }}
                    />
                    {/* Size Preset Pills */}
                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: '6px' }}>
                      {[
                        { label: '50% Small', value: 50 },
                        { label: '100% Normal', value: 100 },
                        { label: '150% Large', value: 150 },
                        { label: '200% XL', value: 200 }
                      ].map(p => {
                        const isSel = (activeSlide.blobSize ?? 100) === p.value;
                        return (
                          <button
                            key={p.value}
                            type="button"
                            onClick={() => onUpdateSlide(activeSlide.id, 'blobSize', p.value)}
                            style={{
                              padding: '2px 6px',
                              fontSize: '9px',
                              fontWeight: 'bold',
                              borderRadius: '4px',
                              border: isSel ? '1px solid #4D0710' : '1px solid var(--border)',
                              backgroundColor: isSel ? '#4D0710' : 'var(--grid)',
                              color: isSel ? '#F4E9E2' : 'var(--primary)',
                              cursor: 'pointer'
                            }}
                          >
                            {p.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Blob Color Picker & Hex Code Input */}
                  <div style={{ paddingTop: '8px', borderTop: '1px dotted var(--border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--primary)' }}>Blob Color / Hex Code:</span>
                      {activeSlide.overrides?.blob && (
                        <button
                          type="button"
                          onClick={() => {
                            const currentOverrides = { ...(activeSlide.overrides || {}) };
                            delete currentOverrides.blob;
                            onUpdateSlide(activeSlide.id, 'overrides', currentOverrides);
                          }}
                          style={{
                            padding: '1px 6px',
                            fontSize: '9px',
                            fontWeight: 'bold',
                            borderRadius: '4px',
                            border: '1px solid var(--border)',
                            backgroundColor: 'transparent',
                            color: '#888',
                            cursor: 'pointer'
                          }}
                          title="Reset to default theme blob color"
                        >
                          ✕ Auto Reset
                        </button>
                      )}
                    </div>

                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                      <input 
                        type="color" 
                        value={getSlideColors(activeSlide, brandSettings).blob} 
                        onChange={(e) => {
                          const currentOverrides = activeSlide.overrides || {};
                          onUpdateSlide(activeSlide.id, 'overrides', {
                            ...currentOverrides,
                            blob: e.target.value
                          });
                        }} 
                        style={{ padding: 0, width: '32px', height: '28px', cursor: 'pointer', borderRadius: '4px', border: '1px solid var(--border)' }} 
                      />
                      <input 
                        type="text" 
                        placeholder="#C8AF9B" 
                        value={activeSlide.overrides?.blob !== undefined ? activeSlide.overrides.blob : (getSlideColors(activeSlide, brandSettings).blob || '#C8AF9B')}
                        onChange={(e) => {
                          const currentOverrides = activeSlide.overrides || {};
                          onUpdateSlide(activeSlide.id, 'overrides', {
                            ...currentOverrides,
                            blob: e.target.value
                          });
                        }}
                        style={{
                          flex: 1,
                          padding: '4px 8px',
                          fontSize: '11px',
                          fontFamily: 'monospace',
                          fontWeight: 'bold',
                          borderRadius: '4px',
                          border: '1px solid var(--border)',
                          backgroundColor: 'var(--grid)',
                          color: 'var(--primary)'
                        }}
                      />
                    </div>

                    {/* Quick Hex Presets */}
                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: '6px' }}>
                      {[
                        { label: '#684F48', color: '#684F48' },
                        { label: '#D6E9ED', color: '#D6E9ED' },
                        { label: '#CCD6D6', color: '#CCD6D6' },
                        { label: '#F9E7C7', color: '#F9E7C7' },
                        { label: '#F4E9E2', color: '#F4E9E2' },
                        { label: '#DFCAB7', color: '#DFCAB7' },
                        { label: '#D9C1BA', color: '#D9C1BA' },
                        { label: '#4D0710', color: '#4D0710' }
                      ].map(preset => (
                        <button
                          key={preset.color}
                          type="button"
                          onClick={() => {
                            const currentOverrides = activeSlide.overrides || {};
                            onUpdateSlide(activeSlide.id, 'overrides', {
                              ...currentOverrides,
                              blob: preset.color
                            });
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '2px 6px',
                            fontSize: '9px',
                            fontWeight: '600',
                            borderRadius: '4px',
                            border: '1px solid var(--border)',
                            backgroundColor: 'var(--grid)',
                            color: 'var(--primary)',
                            cursor: 'pointer'
                          }}
                        >
                          <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: preset.color, display: 'inline-block', border: '1px solid rgba(0,0,0,0.15)' }} />
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {mode === 'carousel' && (
              <div style={{ display: 'flex', marginTop: '10px' }}>
                <button 
                  className="btn-secondary" 
                  style={{ width: '100%', padding: '6px 10px', fontSize: '11px', textAlign: 'center', justifyContent: 'center' }}
                  onClick={() => {
                    const currentColors = getSlideColors(activeSlide, brandSettings);
                    if (onApplyThemeToAllSlides) {
                      onApplyThemeToAllSlides(currentColors.themeKey);
                    }
                  }}
                >
                  Apply Active Theme to ALL Slides
                </button>
              </div>
            )}
          </div>

          {/* Optional Manual Overrides Accordion */}
          <details style={{ marginTop: '10px', fontSize: '11px' }}>
            <summary style={{ cursor: 'pointer', fontWeight: '600', color: 'var(--primary)' }}>
              Manual Color Overrides
            </summary>

            {(() => {
              const colors = getSlideColors(activeSlide, brandSettings);
              const updateOverride = (key, val) => {
                const currentOverrides = activeSlide.overrides || {};
                onUpdateSlide(activeSlide.id, 'overrides', {
                  ...currentOverrides,
                  [key]: val
                });
              };

              return (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '8px' }}>
                  <div className="input-group">
                    <label style={{ fontSize: '10px' }}>Headline Color</label>
                    <input 
                      type="color" 
                      value={colors.headline} 
                      onChange={(e) => updateOverride('headline', e.target.value)} 
                      style={{ padding: 0, height: '28px' }} 
                    />
                  </div>
                  <div className="input-group">
                    <label style={{ fontSize: '10px' }}>Primary Text</label>
                    <input 
                      type="color" 
                      value={colors.primaryText} 
                      onChange={(e) => updateOverride('primaryText', e.target.value)} 
                      style={{ padding: 0, height: '28px' }} 
                    />
                  </div>
                  <div className="input-group">
                    <label style={{ fontSize: '10px' }}>Highlight Accent</label>
                    <input 
                      type="color" 
                      value={colors.highlight} 
                      onChange={(e) => updateOverride('highlight', e.target.value)} 
                      style={{ padding: 0, height: '28px' }} 
                    />
                  </div>
                  <div className="input-group">
                    <label style={{ fontSize: '10px' }}>Small Label</label>
                    <input 
                      type="color" 
                      value={colors.smallLabel} 
                      onChange={(e) => updateOverride('smallLabel', e.target.value)} 
                      style={{ padding: 0, height: '28px' }} 
                    />
                  </div>
                  <div className="input-group">
                    <label style={{ fontSize: '10px' }}>Blob Color</label>
                    <input 
                      type="color" 
                      value={colors.blob} 
                      onChange={(e) => updateOverride('blob', e.target.value)} 
                      style={{ padding: 0, height: '28px' }} 
                    />
                  </div>
                  <div className="input-group">
                    <label style={{ fontSize: '10px' }}>Icon Color</label>
                    <input 
                      type="color" 
                      value={colors.icon} 
                      onChange={(e) => updateOverride('icon', e.target.value)} 
                      style={{ padding: 0, height: '28px' }} 
                    />
                  </div>
                </div>
              );
            })()}
          </details>
        </>
        )}

        {/* Option 2 Specific Controls */}
        {brandSettings.templateStyle === 'modern_microblog' && (
          <div style={{ margin: '14px 0', padding: '14px', backgroundColor: 'var(--grid)', borderRadius: '12px', border: '1px solid var(--border)' }}>
            <label style={{ fontSize: '13px', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '12px', display: 'block' }}>
              Decorative Lines Positioning
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Top-Right Line Controls */}
              <div style={{ padding: '12px', backgroundColor: 'var(--surface)', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)' }}>
                <div style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '8px' }}>Line 1 — Top Right</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ fontSize: '10px', color: 'var(--accent)' }}>X Position</div>
                    <input type="range" min="0" max="1080" value={activeSlide.decoLine1X ?? 750} onChange={(e) => onUpdateSlide(activeSlide.id, 'decoLine1X', Number(e.target.value))} style={{ cursor: 'pointer' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ fontSize: '10px', color: 'var(--accent)' }}>Y Position</div>
                    <input type="range" min="0" max="1350" value={activeSlide.decoLine1Y ?? 350} onChange={(e) => onUpdateSlide(activeSlide.id, 'decoLine1Y', Number(e.target.value))} style={{ cursor: 'pointer' }} />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                  <button type="button" className="btn-secondary" style={{ padding: '4px', fontSize: '10px' }} onClick={() => onUpdateSlide(activeSlide.id, 'decoLine1Y', (activeSlide.decoLine1Y ?? 350) - 20)}>↑ Move Up</button>
                  <button type="button" className="btn-secondary" style={{ padding: '4px', fontSize: '10px' }} onClick={() => onUpdateSlide(activeSlide.id, 'decoLine1Y', (activeSlide.decoLine1Y ?? 350) + 20)}>↓ Move Down</button>
                  <button type="button" className="btn-secondary" style={{ padding: '4px', fontSize: '10px' }} onClick={() => onUpdateSlide(activeSlide.id, 'decoLine1Z', 10)}>Bring Forward</button>
                  <button type="button" className="btn-secondary" style={{ padding: '4px', fontSize: '10px' }} onClick={() => onUpdateSlide(activeSlide.id, 'decoLine1Z', 0)}>Send Backward</button>
                </div>
              </div>

              {/* Bottom-Left Line Controls */}
              <div style={{ padding: '12px', backgroundColor: 'var(--surface)', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)' }}>
                <div style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '8px' }}>Line 2 — Bottom Left</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ fontSize: '10px', color: 'var(--accent)' }}>X Position</div>
                    <input type="range" min="0" max="1080" value={activeSlide.decoLine2X ?? 250} onChange={(e) => onUpdateSlide(activeSlide.id, 'decoLine2X', Number(e.target.value))} style={{ cursor: 'pointer' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ fontSize: '10px', color: 'var(--accent)' }}>Y Position</div>
                    <input type="range" min="0" max="1350" value={activeSlide.decoLine2Y ?? 750} onChange={(e) => onUpdateSlide(activeSlide.id, 'decoLine2Y', Number(e.target.value))} style={{ cursor: 'pointer' }} />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                  <button type="button" className="btn-secondary" style={{ padding: '4px', fontSize: '10px' }} onClick={() => onUpdateSlide(activeSlide.id, 'decoLine2Y', (activeSlide.decoLine2Y ?? 750) - 20)}>↑ Move Up</button>
                  <button type="button" className="btn-secondary" style={{ padding: '4px', fontSize: '10px' }} onClick={() => onUpdateSlide(activeSlide.id, 'decoLine2Y', (activeSlide.decoLine2Y ?? 750) + 20)}>↓ Move Down</button>
                  <button type="button" className="btn-secondary" style={{ padding: '4px', fontSize: '10px' }} onClick={() => onUpdateSlide(activeSlide.id, 'decoLine2Z', 10)}>Bring Forward</button>
                  <button type="button" className="btn-secondary" style={{ padding: '4px', fontSize: '10px' }} onClick={() => onUpdateSlide(activeSlide.id, 'decoLine2Z', 0)}>Send Backward</button>
                </div>
              </div>

              {/* Rich Text Colors Info */}
              <div style={{ marginTop: '8px', padding: '12px', backgroundColor: 'var(--surface)', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)' }}>
                <div style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '8px' }}>🎨 Text Colors</div>
                <div style={{ fontSize: '10px', color: 'var(--muted)', marginBottom: '6px' }}>To color specific words or lines, use tags in the text fields above:</div>
                <div style={{ fontSize: '10px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ display: 'flex', gap: '8px' }}><span style={{ color: '#7868F0', fontWeight: 'bold' }}>[purple]</span> text [/purple]</div>
                  <div style={{ display: 'flex', gap: '8px' }}><span style={{ color: '#00B860', fontWeight: 'bold' }}>[green]</span> text [/green]</div>
                  <div style={{ display: 'flex', gap: '8px' }}><span style={{ color: '#F89048', fontWeight: 'bold' }}>[orange]</span> text [/orange]</div>
                  <div style={{ display: 'flex', gap: '8px' }}><span style={{ color: '#58E0E0', fontWeight: 'bold' }}>[cyan]</span> text [/cyan]</div>
                </div>
              </div>
            </div>
          </div>
        )}
        {/* Layout Selection */}
        {mode === 'single' ? (
          <div className="input-group" style={{ marginTop: '12px' }}>
            <label style={{ fontWeight: 'bold', color: 'var(--primary)' }}>Single Image Layout Type</label>
            <select 
              value={activeSlide.singleLayout || 'statement'} 
              onChange={(e) => {
                const layout = e.target.value;
                onUpdateSlide(activeSlide.id, 'singleLayout', layout);
              }}
              style={{ fontSize: '12px', padding: '6px', fontWeight: '600' }}
            >
              <option value="statement">1. 💬 Statement (High Impact Quote)</option>
              <option value="problem_insight">2. ⚡ Problem + Insight (Two-Block Flow)</option>
              <option value="before_after">3. 🔄 Before / After (Comparison Flow)</option>
              <option value="flow_diagram">4. 📊 Flow Diagram (Architecture / System)</option>
              <option value="metric_result">5. 📈 Metric / Result (Big Number + Note)</option>
              <option value="technical_principle">6. ⚙️ Technical Principle (Principle Quote)</option>
              <option value="image_text">7. 🖼️ Image + Text (Editorial Split Poster)</option>
            </select>
          </div>
        ) : (
          <div className="input-group" style={{ marginTop: '12px' }}>
            <label style={{ fontWeight: 'bold' }}>Slide Layout Type</label>
            <select 
              value={activeSlide.type} 
              onChange={(e) => onUpdateSlide(activeSlide.id, 'type', e.target.value)}
            >
              <option value="cover">Cover Slide</option>
              <option value="content">Standard Content</option>
              <option value="icon_list">Icon List</option>
              <option value="flow">Flow Diagram</option>
              <option value="checklist">Checklist</option>
              <option value="timeline">Timeline Process</option>
              <option value="dark_results">Key Results (Dark)</option>
              <option value="comparison">Do / Don't Comparison</option>
              <option value="tools">Tools & Tech Stack</option>
              <option value="cta">Call to Action (CTA)</option>
            </select>
          </div>
        )}

        {/* ✨ Motion & Dynamic Visuals Section */}
        <div style={{ margin: '16px 0', padding: '14px', backgroundColor: 'rgba(77, 7, 16, 0.05)', borderRadius: '12px', border: '1.5px solid var(--primary)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label style={{ fontSize: '12px', fontWeight: '800', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              ✨ Motion & Dynamic Visual System
            </label>
            <label style={{ fontSize: '11px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
              <input 
                type="checkbox"
                checked={activeSlide.motion?.enabled !== false}
                onChange={(e) => {
                  const currentMotion = activeSlide.motion || {};
                  onUpdateSlide(activeSlide.id, 'motion', { ...currentMotion, enabled: e.target.checked });
                }}
              />
              Motion ON
            </label>
          </div>

          {/* Technical Visual Composition Type Selector */}
          <div className="input-group">
            <label style={{ fontSize: '11px', fontWeight: 'bold' }}>Visual Composition / Diagram Type</label>
            <select
              value={activeSlide.visualType || activeSlide.motion?.visualType || 'standard'}
              onChange={(e) => {
                const val = e.target.value;
                const currentMotion = activeSlide.motion || {};
                if (onUpdateSlideMultiple) {
                  onUpdateSlideMultiple(activeSlide.id, {
                    visualType: val,
                    motion: { ...currentMotion, visualType: val, enabled: true }
                  });
                } else {
                  onUpdateSlide(activeSlide.id, 'visualType', val);
                  onUpdateSlide(activeSlide.id, 'motion', { ...currentMotion, visualType: val, enabled: true });
                }
              }}
              style={{ fontSize: '11px', padding: '6px', fontWeight: '600' }}
            >
              <optgroup label="Standard Layouts">
                <option value="standard">Standard Custom Flow Nodes</option>
              </optgroup>
              <optgroup label="Dynamic Technical Compositions">
                <option value="ai_automation">🤖 AI Automation (Lead → WhatsApp → n8n → AI → CRM)</option>
                <option value="rag_system">📚 RAG System (Docs → Chunking → Vector DB → LLM)</option>
                <option value="lead_automation">🎯 Lead Engine (Lead → Qualify → AI Score → Follow-up)</option>
                <option value="api_architecture">🌐 API Architecture (Client → Gateway → n8n → DB)</option>
                <option value="automation_loop">🔄 Automation Loop (Trigger → Process → AI → Feedback)</option>
              </optgroup>
              <optgroup label="Full 3D Scene Backgrounds (Not Diagrams)">
                <option value="3d_neural">🧠 3D AI Neural Network</option>
                <option value="3d_nodes">🌌 3D Interconnected Cloud Nodes</option>
                <option value="3d_database">🛢️ 3D Floating Database Storage</option>
                <option value="3d_streams">🌊 3D High-Throughput Data Streams</option>
              </optgroup>
            </select>
          </div>
          

          {/* Motion Preset & Data Particles */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <div>
              <label style={{ fontSize: '10px', fontWeight: 'bold' }}>Animation Preset</label>
              <select
                value={activeSlide.motion?.preset || 'workflow_flow'}
                onChange={(e) => {
                  const currentMotion = activeSlide.motion || {};
                  onUpdateSlide(activeSlide.id, 'motion', { ...currentMotion, preset: e.target.value });
                }}
                style={{ fontSize: '10px', padding: '4px' }}
              >
                <option value="workflow_flow">Workflow Data Flow</option>
                <option value="branch_flow">Branching Sequence</option>
                <option value="pipeline_flow">Pipeline Processing</option>
                <option value="draw_path">Draw Path Connection</option>
                <option value="data_flow">Data Particle Flow</option>
                <option value="node_sequence">Staggered Node Sequence</option>
                <option value="pulse">Active Node Pulse</option>
                <option value="fade_in">Fade In</option>
                <option value="slide_in">Slide In Up</option>
                <option value="scale_in">Scale In</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '10px', fontWeight: 'bold' }}>Data Particle Style</label>
              <select
                value={activeSlide.motion?.particleStyle || 'dot'}
                onChange={(e) => {
                  const currentMotion = activeSlide.motion || {};
                  onUpdateSlide(activeSlide.id, 'motion', { ...currentMotion, particleStyle: e.target.value });
                }}
                style={{ fontSize: '10px', padding: '4px' }}
              >
                <option value="dot">Glowing Dot</option>
                <option value="line">Short Beam</option>
                <option value="packet">Data Packet Badge</option>
                <option value="pulse">Pulsing Ring</option>
                <option value="dash">Moving Dash</option>
              </select>
            </div>
          </div>

          {/* Motion Speed & Preview Replay Button */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
            <div style={{ flex: 1 }}>
              <label style={{ fontSize: '10px', fontWeight: 'bold' }}>Animation Speed</label>
              <select
                value={activeSlide.motion?.speed || 'normal'}
                onChange={(e) => {
                  const currentMotion = activeSlide.motion || {};
                  onUpdateSlide(activeSlide.id, 'motion', { ...currentMotion, speed: e.target.value });
                }}
                style={{ fontSize: '10px', padding: '4px', width: '100%' }}
              >
                <option value="slow">Slow & Gentle</option>
                <option value="normal">Balanced (Normal)</option>
                <option value="fast">Fast & Snappy</option>
              </select>
            </div>

            <button
              type="button"
              className="btn-secondary"
              style={{ padding: '6px 10px', fontSize: '11px', marginTop: '14px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
              onClick={() => {
                const currentMotion = activeSlide.motion || {};
                const newReplayKey = (currentMotion.replayKey || 0) + 1;
                onUpdateSlide(activeSlide.id, 'motion', { ...currentMotion, enabled: true, replayKey: newReplayKey });
              }}
            >
              ▶️ Replay Preview
            </button>
          </div>
        </div>

        {/* Dedicated Image Settings Section for Single Image Mode */}
        {mode === 'single' && (
          <div style={{ margin: '16px 0', padding: '14px', backgroundColor: 'var(--grid)', borderRadius: '12px', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <label style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ImageIcon size={16} /> Dedicated Image Settings & Placement
            </label>

            {/* Image Source */}
            <div className="input-group">
              <label style={{ fontSize: '11px', fontWeight: 'bold' }}>Image Source</label>
              <input 
                type="file" 
                accept="image/*"
                onChange={(e) => handleImageUpload(e, (url) => onUpdateSlide(activeSlide.id, 'imageUrl', url))}
                style={{ padding: '4px', fontSize: '11px' }}
              />
              <div style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
                <input 
                  type="text" 
                  placeholder="Or paste Image URL here..." 
                  value={activeSlide.imageUrl?.startsWith('data:') ? '[ Local Uploaded Image File ]' : (activeSlide.imageUrl || '')}
                  readOnly={Boolean(activeSlide.imageUrl?.startsWith('data:'))}
                  onChange={(e) => {
                    if (!activeSlide.imageUrl?.startsWith('data:')) {
                      onUpdateSlide(activeSlide.id, 'imageUrl', e.target.value);
                    }
                  }}
                  style={{ 
                    flex: 1, 
                    fontSize: '11px', 
                    padding: '4px 6px',
                    fontStyle: activeSlide.imageUrl?.startsWith('data:') ? 'italic' : 'normal',
                    opacity: activeSlide.imageUrl?.startsWith('data:') ? 0.75 : 1
                  }}
                />
                {activeSlide.imageUrl && (
                  <button 
                    type="button"
                    className="btn-secondary" 
                    style={{ padding: '0 8px', color: 'red', borderColor: 'red', fontSize: '11px' }} 
                    onClick={() => onUpdateSlide(activeSlide.id, 'imageUrl', '')}
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Image Placement Options */}
            <div className="input-group">
              <label style={{ fontSize: '11px', fontWeight: 'bold' }}>Image Placement / Position</label>
              <select 
                value={activeSlide.singleImagePlacement || 'none'}
                onChange={(e) => onUpdateSlide(activeSlide.id, 'singleImagePlacement', e.target.value)}
                style={{ fontSize: '11px', padding: '6px', fontWeight: '600' }}
              >
                <option value="none">1. No Image (Text Only)</option>
                <option value="full_background">2. Full Background</option>
                <option value="top">3. Top (Above Headline)</option>
                <option value="bottom">4. Bottom (Below Content)</option>
                <option value="left">5. Left (Text Right)</option>
                <option value="right">6. Right (Text Left)</option>
                <option value="center">7. Center (Between Headline & Body)</option>
                <option value="replace_headline">8. Replace Headline (Image Area)</option>
                <option value="replace_body">9. Replace Body Content (Image Area)</option>
                <option value="split_left">10. Image + Text Split (Image Left)</option>
                <option value="split_right">11. Image + Text Split (Image Right)</option>
                <option value="custom_free">12. Custom / Free Position (Draggable & Canvas Snap)</option>
              </select>
            </div>

            {/* Custom Free Dragging Controls */}
            {activeSlide.singleImagePlacement === 'custom_free' && (
              <div style={{ padding: '10px', backgroundColor: 'var(--background)', borderRadius: '8px', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  ✨ Free Drag Position (Click & Drag on Slide Canvas!)
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <div>
                    <label style={{ fontSize: '10px', opacity: 0.8 }}>X Position ({activeSlide.freeX !== undefined ? activeSlide.freeX : 50}%)</label>
                    <input type="range" min="0" max="100" value={activeSlide.freeX !== undefined ? activeSlide.freeX : 50} onChange={(e) => onUpdateSlide(activeSlide.id, 'freeX', Number(e.target.value))} />
                  </div>
                  <div>
                    <label style={{ fontSize: '10px', opacity: 0.8 }}>Y Position ({activeSlide.freeY !== undefined ? activeSlide.freeY : 50}%)</label>
                    <input type="range" min="0" max="100" value={activeSlide.freeY !== undefined ? activeSlide.freeY : 50} onChange={(e) => onUpdateSlide(activeSlide.id, 'freeY', Number(e.target.value))} />
                  </div>
                  <div>
                    <label style={{ fontSize: '10px', opacity: 0.8 }}>Width ({activeSlide.freeWidth || 460}px)</label>
                    <input type="range" min="100" max="900" step="10" value={activeSlide.freeWidth || 460} onChange={(e) => onUpdateSlide(activeSlide.id, 'freeWidth', Number(e.target.value))} />
                  </div>
                  <div>
                    <label style={{ fontSize: '10px', opacity: 0.8 }}>Height ({activeSlide.freeHeight || 320}px)</label>
                    <input type="range" min="100" max="900" step="10" value={activeSlide.freeHeight || 320} onChange={(e) => onUpdateSlide(activeSlide.id, 'freeHeight', Number(e.target.value))} />
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                  <label style={{ fontSize: '10px', fontWeight: 'bold' }}>Layer Z-Index</label>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <button 
                      type="button" 
                      className={`mode-btn ${activeSlide.imageZIndex === 10 ? 'active' : ''}`}
                      onClick={() => onUpdateSlide(activeSlide.id, 'imageZIndex', 10)}
                      style={{ fontSize: '9px', padding: '3px 6px' }}
                    >
                      Bring Forward
                    </button>
                    <button 
                      type="button" 
                      className={`mode-btn ${(!activeSlide.imageZIndex || activeSlide.imageZIndex === 1) ? 'active' : ''}`}
                      onClick={() => onUpdateSlide(activeSlide.id, 'imageZIndex', 1)}
                      style={{ fontSize: '9px', padding: '3px 6px' }}
                    >
                      Send Backward
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Image Treatment Style */}
            <div className="input-group">
              <label style={{ fontSize: '11px', fontWeight: 'bold' }}>Image Treatment Style</label>
              <select 
                value={activeSlide.imageTreatment || 'editorial'}
                onChange={(e) => onUpdateSlide(activeSlide.id, 'imageTreatment', e.target.value)}
                style={{ fontSize: '11px', padding: '4px' }}
              >
                <option value="editorial">Editorial (Default - Thin Border & Warm Frame)</option>
                <option value="clean">Clean (Borderless Minimal)</option>
                <option value="soft">Soft (Soft Corners & Drop Shadow)</option>
                <option value="full_bleed">Full Bleed (Edge to Edge)</option>
                <option value="card">Card (Contained Card Frame)</option>
              </select>
            </div>

            {/* Image Fit & Shape */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 'bold' }}>Object Fit</label>
                <select value={activeSlide.imageFit || 'cover'} onChange={(e) => onUpdateSlide(activeSlide.id, 'imageFit', e.target.value)} style={{ fontSize: '10px', padding: '4px' }}>
                  <option value="cover">Cover (Fill & Crop)</option>
                  <option value="contain">Contain (Fit Aspect)</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: '10px', fontWeight: 'bold' }}>Shape / Radius</label>
                <select value={activeSlide.imageShape || 'rounded'} onChange={(e) => onUpdateSlide(activeSlide.id, 'imageShape', e.target.value)} style={{ fontSize: '10px', padding: '4px' }}>
                  <option value="original">Original (Sharp 0px)</option>
                  <option value="rounded">Rounded (20px)</option>
                  <option value="circle">Circle (50%)</option>
                  <option value="blob">Organic Soft Blob</option>
                  <option value="full_bleed">Full Bleed</option>
                </select>
              </div>
            </div>

            {/* Image Opacity */}
            <div>
              <label style={{ fontSize: '10px', fontWeight: 'bold', display: 'flex', justifyContent: 'space-between' }}>
                <span>Image Opacity</span>
                <span>{activeSlide.imageOpacity !== undefined ? activeSlide.imageOpacity : 100}%</span>
              </label>
              <input type="range" min="10" max="100" value={activeSlide.imageOpacity !== undefined ? activeSlide.imageOpacity : 100} onChange={(e) => onUpdateSlide(activeSlide.id, 'imageOpacity', Number(e.target.value))} />
            </div>

            {/* Image Overlay */}
            <div style={{ padding: '8px', backgroundColor: 'var(--background)', borderRadius: '6px', border: '1px solid var(--border)' }}>
              <label style={{ fontSize: '11px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <input type="checkbox" checked={activeSlide.imageOverlay || false} onChange={(e) => onUpdateSlide(activeSlide.id, 'imageOverlay', e.target.checked)} />
                Enable Image Color Overlay
              </label>
              {activeSlide.imageOverlay && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '6px' }}>
                  <div>
                    <label style={{ fontSize: '9px' }}>Color</label>
                    <input type="color" value={activeSlide.imageOverlayColor || '#000000'} onChange={(e) => onUpdateSlide(activeSlide.id, 'imageOverlayColor', e.target.value)} style={{ padding: 0, height: '26px' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '9px' }}>Opacity ({activeSlide.imageOverlayOpacity || 40}%)</label>
                    <input type="range" min="0" max="100" value={activeSlide.imageOverlayOpacity || 40} onChange={(e) => onUpdateSlide(activeSlide.id, 'imageOverlayOpacity', Number(e.target.value))} />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Text Inputs & Layout Content Editor */}
        {mode === 'single' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* Headline Title Input (Always editable with Clear button) */}
            <div className="input-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={{ fontWeight: 'bold', color: 'var(--primary)' }}>
                  {activeSlide.singleLayout === 'statement' || activeSlide.singleLayout === 'image_text' || !activeSlide.singleLayout ? 'Headline Statement (Main Big Text)' : 'Main Slide Title (Optional Above Layout)'}
                </label>
                {activeSlide.title && (
                  <button 
                    type="button" 
                    onClick={() => onUpdateSlide(activeSlide.id, 'title', '')}
                    style={{ fontSize: '9px', color: '#D9534F', border: 'none', background: 'none', cursor: 'pointer', textDecoration: 'underline', fontWeight: 'bold' }}
                  >
                    ✕ Clear Title
                  </button>
                )}
              </div>
              <textarea 
                rows="2" 
                value={activeSlide.title || ''} 
                onChange={(e) => onUpdateSlide(activeSlide.id, 'title', e.target.value)}
                placeholder={activeSlide.singleLayout === 'technical_principle' ? "Optional main headline above principle card (or leave empty)..." : "High impact headline title..."}
                style={{ fontSize: '13px', fontWeight: 'bold' }}
              />
            </div>

            {(activeSlide.singleLayout === 'statement' || activeSlide.singleLayout === 'image_text' || !activeSlide.singleLayout) && (
              <div className="input-group">
                <label>Supporting Text / Subtitle</label>
                <textarea 
                  rows="2" 
                  value={activeSlide.subtitle || ''} 
                  onChange={(e) => onUpdateSlide(activeSlide.id, 'subtitle', e.target.value)}
                  placeholder="Supporting statement or takeaway..."
                />
              </div>
            )}

            <div className="input-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={{ fontSize: '11px', opacity: 0.9 }}>Category Tag (Small Uppercase Label Above Title - Optional)</label>
                {activeSlide.categoryTag && (
                  <button 
                    type="button" 
                    onClick={() => onUpdateSlide(activeSlide.id, 'categoryTag', '')}
                    style={{ fontSize: '9px', color: '#D9534F', border: 'none', background: 'none', cursor: 'pointer', textDecoration: 'underline', fontWeight: 'bold' }}
                  >
                    ✕ Clear Tag
                  </button>
                )}
              </div>
              <input 
                type="text" 
                value={activeSlide.categoryTag || ''} 
                onChange={(e) => onUpdateSlide(activeSlide.id, 'categoryTag', e.target.value)}
                placeholder="e.g. AUTOMATION POV, CLIENT LESSON (Optional small label)..."
                style={{ fontSize: '11px' }}
              />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '6px' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ fontSize: '9px', padding: '3px 6px', color: '#D9534F' }}
                  onClick={() => onUpdateSlide(activeSlide.id, 'categoryTag', '')}
                >
                  ✕ None (Clear)
                </button>
                {['ENGINEERING NOTE', 'CLIENT LESSON', 'AUTOMATION POV', 'PRODUCTION NOTE', 'BUSINESS PROBLEM', 'BUILDING IN PUBLIC'].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className="btn-secondary"
                    style={{ fontSize: '9px', padding: '3px 6px' }}
                    onClick={() => onUpdateSlide(activeSlide.id, 'categoryTag', tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {activeSlide.singleLayout === 'problem_insight' && (
              <>
                <div className="input-group">
                  <label>Problem Header</label>
                  <input type="text" value={activeSlide.problemTitle || 'THE PROBLEM'} onChange={(e) => onUpdateSlide(activeSlide.id, 'problemTitle', e.target.value)} />
                </div>
                <div className="input-group">
                  <label>Problem Description</label>
                  <textarea rows="3" value={activeSlide.problemText || ''} onChange={(e) => onUpdateSlide(activeSlide.id, 'problemText', e.target.value)} placeholder="Describe the problem..." />
                </div>
                <div className="input-group">
                  <label>Insight Header</label>
                  <input type="text" value={activeSlide.insightTitle || 'THE INSIGHT'} onChange={(e) => onUpdateSlide(activeSlide.id, 'insightTitle', e.target.value)} />
                </div>
                <div className="input-group">
                  <label>Insight Description</label>
                  <textarea rows="2" value={activeSlide.insightText || ''} onChange={(e) => onUpdateSlide(activeSlide.id, 'insightText', e.target.value)} placeholder="Describe the insight..." />
                </div>
              </>
            )}

            {activeSlide.singleLayout === 'before_after' && (
              <>
                <div className="input-group">
                  <label>Before Header & Flow</label>
                  <input type="text" value={activeSlide.beforeTitle || 'BEFORE'} onChange={(e) => onUpdateSlide(activeSlide.id, 'beforeTitle', e.target.value)} style={{ marginBottom: '4px' }} />
                  <textarea rows="2" value={activeSlide.beforeText || ''} onChange={(e) => onUpdateSlide(activeSlide.id, 'beforeText', e.target.value)} placeholder="e.g. Manual → Copy → CRM" />
                </div>
                <div className="input-group">
                  <label>After Header & Flow</label>
                  <input type="text" value={activeSlide.afterTitle || 'AFTER'} onChange={(e) => onUpdateSlide(activeSlide.id, 'afterTitle', e.target.value)} style={{ marginBottom: '4px' }} />
                  <textarea rows="2" value={activeSlide.afterText || ''} onChange={(e) => onUpdateSlide(activeSlide.id, 'afterText', e.target.value)} placeholder="e.g. Capture → Automate → Sync" />
                </div>
              </>
            )}

            {activeSlide.singleLayout === 'metric_result' && (
              <>
                <div className="input-group">
                  <label>Big Metric Value</label>
                  <input type="text" value={activeSlide.metricValue || '9 weeks/year'} onChange={(e) => onUpdateSlide(activeSlide.id, 'metricValue', e.target.value)} placeholder="e.g. 9 weeks/year or +140%" />
                </div>
                <div className="input-group">
                  <label>Supporting Metric Statement</label>
                  <textarea rows="2" value={activeSlide.metricLabel || ''} onChange={(e) => onUpdateSlide(activeSlide.id, 'metricLabel', e.target.value)} placeholder="Small supporting statement..." />
                </div>
              </>
            )}

            {activeSlide.singleLayout === 'technical_principle' && (
              <>
                <div className="input-group">
                  <label>Principle Header / Number</label>
                  <input type="text" value={activeSlide.principleNumber || 'TECHNICAL PRINCIPLE #01'} onChange={(e) => onUpdateSlide(activeSlide.id, 'principleNumber', e.target.value)} />
                </div>
                <div className="input-group">
                  <label>Principle Quote</label>
                  <textarea rows="3" value={activeSlide.principleQuote || ''} onChange={(e) => onUpdateSlide(activeSlide.id, 'principleQuote', e.target.value)} placeholder="e.g. Don't automate the decision..." />
                </div>
              </>
            )}

            {activeSlide.singleLayout === 'flow_diagram' && (
              <div className="input-group">
                <label>Flow Diagram Subtitle / Note</label>
                <textarea rows="2" value={activeSlide.subtitle || ''} onChange={(e) => onUpdateSlide(activeSlide.id, 'subtitle', e.target.value)} placeholder="Optional flow description note..." />
              </div>
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div className="input-group">
              <label style={{ fontWeight: 'bold', color: 'var(--primary)' }}>Headline Title (Main Big Text)</label>
              <textarea 
                rows="2"
                value={activeSlide.title || ''} 
                onChange={(e) => onUpdateSlide(activeSlide.id, 'title', e.target.value)}
                placeholder="Write your main big slide headline title here..."
                style={{ fontSize: '13px', fontWeight: 'bold' }}
              />
            </div>

            <div className="input-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={{ fontSize: '11px', opacity: 0.9 }}>Category Tag (Small Uppercase Label Above Headline - Optional)</label>
                {(activeSlide.categoryTag || activeSlide.tag) && (
                  <button 
                    type="button" 
                    onClick={() => {
                      onUpdateSlide(activeSlide.id, 'categoryTag', '');
                      onUpdateSlide(activeSlide.id, 'tag', '');
                    }}
                    style={{ fontSize: '9px', color: '#D9534F', border: 'none', background: 'none', cursor: 'pointer', textDecoration: 'underline', fontWeight: 'bold' }}
                  >
                    ✕ Clear Tag
                  </button>
                )}
              </div>
              <input 
                type="text" 
                value={activeSlide.categoryTag || activeSlide.tag || ''} 
                onChange={(e) => onUpdateSlide(activeSlide.id, 'categoryTag', e.target.value)}
                placeholder="e.g. THE PROBLEM, THE APPROACH (Optional small header)..."
                style={{ fontSize: '11px' }}
              />
            </div>

            {(activeSlide.type === 'cover' || activeSlide.type === 'cta') && (
              <div className="input-group">
                <label>Subtitle / Sub-Headline</label>
                <textarea 
                  rows="2"
                  value={activeSlide.subtitle || ''} 
                  onChange={(e) => onUpdateSlide(activeSlide.id, 'subtitle', e.target.value)}
                  placeholder="Subheadline text..."
                />
              </div>
            )}
          </div>
        )}

        {/* Universal CTA Button Label */}
        <div className="input-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label style={{ fontSize: '11px', fontWeight: 'bold' }}>CTA Button Label (Optional Bottom Pill Button)</label>
            {activeSlide.ctaButtonText && (
              <button 
                type="button" 
                onClick={() => onUpdateSlide(activeSlide.id, 'ctaButtonText', '')}
                style={{ fontSize: '9px', color: '#D9534F', border: 'none', background: 'none', cursor: 'pointer', textDecoration: 'underline', fontWeight: 'bold' }}
              >
                ✕ Remove Button
              </button>
            )}
          </div>
          <input 
            type="text" 
            value={activeSlide.ctaButtonText || ''} 
            onChange={(e) => onUpdateSlide(activeSlide.id, 'ctaButtonText', e.target.value)}
            placeholder="e.g. Let's connect."
          />
        </div>

        {/* Takeaway Footer Text (Orange line at bottom) */}
        <div className="input-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label style={{ fontSize: '11px', fontWeight: 'bold' }}>Takeaway Footer Text (Optional Orange Text at Bottom)</label>
            {activeSlide.takeaway && (
              <button 
                type="button" 
                onClick={() => onUpdateSlide(activeSlide.id, 'takeaway', '')}
                style={{ fontSize: '9px', color: '#D9534F', border: 'none', background: 'none', cursor: 'pointer', textDecoration: 'underline', fontWeight: 'bold' }}
              >
                ✕ Clear
              </button>
            )}
          </div>
          <input 
            type="text" 
            value={activeSlide.takeaway || ''} 
            onChange={(e) => onUpdateSlide(activeSlide.id, 'takeaway', e.target.value)}
            placeholder="e.g. AGENT ONLY JOINS WHEN READY."
          />
        </div>

        {/* Horizontal Divider Line Toggle */}
        {brandSettings.templateStyle !== 'modern_microblog' && (
        <div className="input-group" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 10px', backgroundColor: 'var(--grid)', borderRadius: '8px', border: '1px solid var(--border)' }}>
          <label style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <input 
              type="checkbox" 
              checked={activeSlide.showDivider !== false}
              onChange={(e) => onUpdateSlide(activeSlide.id, 'showDivider', e.target.checked)}
            />
            ➖ Show Horizontal Accent Divider Line
          </label>
          {activeSlide.showDivider !== false && (
            <button 
              type="button" 
              onClick={() => onUpdateSlide(activeSlide.id, 'showDivider', false)}
              style={{ fontSize: '9px', color: '#D9534F', border: 'none', background: 'none', cursor: 'pointer', textDecoration: 'underline', fontWeight: 'bold' }}
            >
              ✕ Remove Line
            </button>
          )}
        </div>
        )}
        <div className="input-group">
          <label style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>{activeSlide.singleLayout === 'technical_principle' ? 'Content / Body (Explanation Text Below Quote)' : 'Content / Body'}</span>
            <label style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 'bold', color: 'var(--primary)', cursor: 'pointer' }}>
              <input 
                type="checkbox" 
                checked={activeSlide.isBulletList || false}
                onChange={(e) => onUpdateSlide(activeSlide.id, 'isBulletList', e.target.checked)}
              />
              • Bullet Points
            </label>
          </label>
          
          {activeSlide.type === 'tools' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {/* Global Icon Size Slider for Tools */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '8px', backgroundColor: 'var(--grid)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)' }}>
                    📐 Global Icon Size (All Tools Icons): {activeSlide.globalIconSize || 100}%
                  </label>
                  {(activeSlide.globalIconSize && activeSlide.globalIconSize !== 100) && (
                    <button 
                      type="button"
                      onClick={() => onUpdateSlide(activeSlide.id, 'globalIconSize', 100)}
                      style={{ fontSize: '9px', background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', textDecoration: 'underline' }}
                    >
                      Reset
                    </button>
                  )}
                </div>
                <input 
                  type="range" 
                  min="50" 
                  max="200" 
                  step="5" 
                  value={activeSlide.globalIconSize || 100} 
                  onChange={(e) => onUpdateSlide(activeSlide.id, 'globalIconSize', Number(e.target.value))} 
                />
              </div>

              {/* Tools Columns and Scale Controls */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <div style={{ padding: '8px', backgroundColor: 'var(--grid)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                  <label style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)' }}>Columns: {activeSlide.toolsColumns || 2}</label>
                  <input 
                    type="range" 
                    min="1" 
                    max="4" 
                    step="1" 
                    value={activeSlide.toolsColumns || 2} 
                    onChange={(e) => onUpdateSlide(activeSlide.id, 'toolsColumns', Number(e.target.value))} 
                    style={{ width: '100%', marginTop: '4px' }}
                  />
                </div>
                <div style={{ padding: '8px', backgroundColor: 'var(--grid)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                  <label style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)' }}>Box Scale: {activeSlide.toolsScale || 100}%</label>
                  <input 
                    type="range" 
                    min="50" 
                    max="150" 
                    step="5" 
                    value={activeSlide.toolsScale || 100} 
                    onChange={(e) => onUpdateSlide(activeSlide.id, 'toolsScale', Number(e.target.value))} 
                    style={{ width: '100%', marginTop: '4px' }}
                  />
                </div>
              </div>

              {/* ⚡ Quick Bulk Paste Tools */}
              <div style={{
                padding: '10px 12px',
                backgroundColor: 'rgba(77, 7, 16, 0.04)',
                borderRadius: '10px',
                border: '1.5px solid var(--primary)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px'
              }}>
                <label style={{ fontSize: '11px', fontWeight: '800', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  ⚡ Quick Bulk Paste Tools & Tech Stack
                </label>
                <p style={{ fontSize: '10px', color: 'var(--muted)', margin: 0, lineHeight: 1.3 }}>
                  Paste tools below (e.g. <code>OpenAI - LLM Engine</code> or <code>n8n</code>). Icons auto-fill!
                </p>
                <textarea 
                  rows="4"
                  placeholder={"OpenAI - LLM Orchestration\nn8n - Automation Engine\nSupabase - Vector DB\nOdoo - ERP CRM"}
                  value={bulkListText}
                  onChange={(e) => setBulkListText(e.target.value)}
                  style={{
                    fontSize: '11px',
                    fontFamily: 'monospace',
                    padding: '6px 8px',
                    borderRadius: '6px',
                    border: '1px solid var(--border)',
                    lineHeight: '1.3',
                    width: '100%',
                    boxSizing: 'border-box'
                  }}
                />
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  <button 
                    type="button"
                    className="btn-primary"
                    onClick={() => handleParseBulkListItems()}
                    style={{ flex: 1, padding: '5px 8px', fontSize: '11px' }}
                  >
                    ✨ Convert & Auto-Fill Tool Cards
                  </button>
                  {bulkListText && (
                    <button 
                      type="button"
                      className="btn-secondary"
                      onClick={() => setBulkListText('')}
                      style={{ padding: '5px 8px', fontSize: '10px', color: '#D9534F' }}
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              <label style={{ fontSize: '11px', fontWeight: 'bold' }}>Tools & Tech Stack List (Side-by-Side 2 Columns)</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', width: '100%' }}>
                {(activeSlide.toolsList || [
                  { name: 'OpenAI', description: 'LLM Orchestration', icon: 'OpenAI' },
                  { name: 'n8n', description: 'Workflow Engine', icon: 'Workflow' }
                ]).map((tool, idx) => {
                  if (!tool) tool = {};
                  return (
                  <div key={idx} style={{ padding: '8px', border: '1px solid var(--border)', borderRadius: '10px', backgroundColor: 'var(--grid)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)' }}>Tool #{idx + 1}</span>
                      <button 
                        type="button"
                        onClick={() => {
                          const newTools = [...(activeSlide.toolsList || [])];
                          newTools.splice(idx, 1);
                          onUpdateSlide(activeSlide.id, 'toolsList', newTools);
                        }}
                        style={{ background: 'none', border: 'none', color: 'red', cursor: 'pointer', fontSize: '11px' }}
                      >
                        <Trash2 size={13}/>
                      </button>
                    </div>

                    <IconPicker 
                      label="Icon"
                      selectedIcon={tool.icon || tool.name || 'Sparkles'}
                      onSelectIcon={(newIcon) => {
                        const newTools = [...(activeSlide.toolsList || [])];
                        newTools[idx] = { ...newTools[idx], icon: newIcon };
                        onUpdateSlide(activeSlide.id, 'toolsList', newTools);
                      }}
                    />

                    <input 
                      type="text" 
                      placeholder="Tool Name (e.g. OpenAI)" 
                      value={tool.name || ''} 
                      onChange={(e) => {
                        const newTools = [...(activeSlide.toolsList || [])];
                        newTools[idx] = { ...newTools[idx], name: e.target.value };
                        onUpdateSlide(activeSlide.id, 'toolsList', newTools);
                      }} 
                      style={{ fontSize: '11px', padding: '4px 6px' }} 
                    />

                    <input 
                      type="text" 
                      placeholder="Description..." 
                      value={tool.description || ''} 
                      onChange={(e) => {
                        const newTools = [...(activeSlide.toolsList || [])];
                        newTools[idx] = { ...newTools[idx], description: e.target.value };
                        onUpdateSlide(activeSlide.id, 'toolsList', newTools);
                      }} 
                      style={{ fontSize: '11px', padding: '4px 6px' }} 
                    />

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2px' }}>
                      <label style={{ fontSize: '10px', opacity: 0.85 }}>Icon Size:</label>
                      <input 
                        type="range" 
                        min="16" 
                        max="64" 
                        step="2" 
                        value={tool.iconSize || 32} 
                        onChange={(e) => {
                          const newTools = [...(activeSlide.toolsList || [])];
                          newTools[idx] = { ...newTools[idx], iconSize: Number(e.target.value) };
                          onUpdateSlide(activeSlide.id, 'toolsList', newTools);
                        }} 
                        style={{ width: '80px' }}
                        title="Individual tool icon size"
                      />
                    </div>
                  </div>
                );
                })}
              </div>
              <button 
                type="button"
                className="btn-secondary" 
                onClick={() => {
                  const newTools = [...(activeSlide.toolsList || []), { name: 'New Tool', description: 'Tool description...', icon: 'Sparkles' }];
                  onUpdateSlide(activeSlide.id, 'toolsList', newTools);
                }}
              >
                + Add Tool Card
              </button>
            </div>
          ) : activeSlide.type === 'comparison' ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', width: '100%', boxSizing: 'border-box' }}>
              {/* Left Column: Don't / Before */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', padding: '8px', borderRadius: '8px', border: '1px solid rgba(217, 83, 79, 0.3)', backgroundColor: 'var(--grid)' }}>
                <label style={{ fontSize: '10px', fontWeight: 'bold', color: '#D9534F' }}>
                  ❌ Left (Don't)
                </label>
                <input 
                  type="text"
                  placeholder="Don't"
                  value={activeSlide.titleLeft !== undefined ? activeSlide.titleLeft : "Don't"} 
                  onChange={(e) => onUpdateSlide(activeSlide.id, 'titleLeft', e.target.value)}
                  style={{ fontSize: '11px', padding: '4px 6px', borderLeft: '3px solid #D9534F' }}
                />
                <label style={{ fontSize: '9px', opacity: 0.85 }}>Points (1 per line)</label>
                <textarea 
                  rows="5"
                  value={activeSlide.contentLeft || ''} 
                  onChange={(e) => onUpdateSlide(activeSlide.id, 'contentLeft', e.target.value)}
                  placeholder="- Don't do manual tracking&#10;- Don't delay responses"
                  style={{ fontSize: '11px', padding: '6px', borderLeft: '3px solid #D9534F', lineHeight: 1.3 }}
                />
              </div>

              {/* Right Column: Do / After */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', padding: '8px', borderRadius: '8px', border: '1px solid rgba(46, 154, 102, 0.3)', backgroundColor: 'var(--grid)' }}>
                <label style={{ fontSize: '10px', fontWeight: 'bold', color: '#2E9A66' }}>
                  ✅ Right (Do)
                </label>
                <input 
                  type="text"
                  placeholder="Do"
                  value={activeSlide.titleRight !== undefined ? activeSlide.titleRight : "Do"} 
                  onChange={(e) => onUpdateSlide(activeSlide.id, 'titleRight', e.target.value)}
                  style={{ fontSize: '11px', padding: '4px 6px', borderLeft: '3px solid #2E9A66' }}
                />
                <label style={{ fontSize: '9px', opacity: 0.85 }}>Points (1 per line)</label>
                <textarea 
                  rows="5"
                  value={activeSlide.contentRight || ''} 
                  onChange={(e) => onUpdateSlide(activeSlide.id, 'contentRight', e.target.value)}
                  placeholder="- Automate lead capture&#10;- Instant CRM sync"
                  style={{ fontSize: '11px', padding: '6px', borderLeft: '3px solid #2E9A66', lineHeight: 1.3 }}
                />
              </div>
            </div>
          ) : activeSlide.type === 'timeline' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '8px', backgroundColor: 'var(--grid)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)' }}>
                    Intro / Description Line (Optional text before steps)
                  </label>
                  {activeSlide.content && (
                    <button 
                      type="button" 
                      onClick={() => onUpdateSlide(activeSlide.id, 'content', '')}
                      style={{ fontSize: '9px', color: 'red', border: 'none', background: 'none', cursor: 'pointer', textDecoration: 'underline' }}
                    >
                      Clear Text
                    </button>
                  )}
                </div>
                <textarea 
                  rows="2"
                  value={activeSlide.content || ''} 
                  onChange={(e) => onUpdateSlide(activeSlide.id, 'content', e.target.value)}
                  placeholder="e.g. Follow these step-by-step phases to execute..."
                  style={{ fontSize: '11px', padding: '6px', width: '100%', boxSizing: 'border-box' }} 
                />
              </div>

              {/* Global Icon / Step Badge Size Slider */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '8px', backgroundColor: 'var(--grid)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)' }}>
                    📐 Global Step Badge Size (All Steps): {activeSlide.globalIconSize || 100}%
                  </label>
                  {(activeSlide.globalIconSize && activeSlide.globalIconSize !== 100) && (
                    <button 
                      type="button"
                      onClick={() => onUpdateSlide(activeSlide.id, 'globalIconSize', 100)}
                      style={{ fontSize: '9px', background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', textDecoration: 'underline' }}
                    >
                      Reset
                    </button>
                  )}
                </div>
                <input 
                  type="range" 
                  min="50" 
                  max="200" 
                  step="5" 
                  value={activeSlide.globalIconSize || 100} 
                  onChange={(e) => onUpdateSlide(activeSlide.id, 'globalIconSize', Number(e.target.value))} 
                />
              </div>

              {/* ⚡ Quick Bulk Paste Timeline Steps */}
              <div style={{
                padding: '10px 12px',
                backgroundColor: 'rgba(77, 7, 16, 0.04)',
                borderRadius: '10px',
                border: '1.5px solid var(--primary)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px'
              }}>
                <label style={{ fontSize: '11px', fontWeight: '800', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  ⚡ Quick Bulk Paste Timeline Steps
                </label>
                <p style={{ fontSize: '10px', color: 'var(--muted)', margin: 0, lineHeight: 1.3 }}>
                  Paste steps below (1 per line). They will be formatted into numbered timeline steps automatically!
                </p>
                <textarea 
                  rows="4"
                  placeholder={"Phase 1: Audit & Process Mapping\nPhase 2: n8n Workflow Build\nPhase 3: Testing & Deployment"}
                  value={bulkListText}
                  onChange={(e) => setBulkListText(e.target.value)}
                  style={{
                    fontSize: '11px',
                    fontFamily: 'monospace',
                    padding: '6px 8px',
                    borderRadius: '6px',
                    border: '1px solid var(--border)',
                    lineHeight: '1.3',
                    width: '100%',
                    boxSizing: 'border-box'
                  }}
                />
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  <button 
                    type="button"
                    className="btn-primary"
                    onClick={() => handleParseBulkListItems()}
                    style={{ flex: 1, padding: '5px 8px', fontSize: '11px' }}
                  >
                    ✨ Convert & Auto-Fill Steps
                  </button>
                  {bulkListText && (
                    <button 
                      type="button"
                      className="btn-secondary"
                      onClick={() => setBulkListText('')}
                      style={{ padding: '5px 8px', fontSize: '10px', color: '#D9534F' }}
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              <label style={{ fontSize: '11px', fontWeight: 'bold' }}>Timeline Steps List (Numbered 1, 2, 3...)</label>
              {(activeSlide.items || [
                { label: 'Phase 1: Audit & Process Mapping' },
                { label: 'Phase 2: n8n Workflow Build' },
                { label: 'Phase 3: Testing & Deployment' }
              ]).map((item, idx) => {
                if (!item) item = {};
                const itemLabel = typeof item === 'string' ? item : (item.label || '');

                return (
                  <div key={idx} style={{ padding: '10px', border: '1px solid var(--border)', borderRadius: '10px', backgroundColor: 'var(--grid)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)' }}>Step #{idx + 1}</span>
                      <button 
                        type="button"
                        onClick={() => {
                          const currentItems = [...(activeSlide.items || [])];
                          currentItems.splice(idx, 1);
                          onUpdateSlide(activeSlide.id, 'items', currentItems);
                        }}
                        style={{ background: 'none', border: 'none', color: 'red', cursor: 'pointer', fontSize: '11px' }}
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                    <input 
                      type="text" 
                      value={itemLabel} 
                      onChange={(e) => {
                        const currentItems = [...(activeSlide.items || [])];
                        const updatedItem = typeof currentItems[idx] === 'string' ? { label: e.target.value } : { ...currentItems[idx], label: e.target.value };
                        currentItems[idx] = updatedItem;
                        onUpdateSlide(activeSlide.id, 'items', currentItems);
                      }} 
                      placeholder={`Step #${idx + 1} text...`}
                      style={{ fontSize: '12px', padding: '6px', width: '100%', boxSizing: 'border-box' }} 
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2px' }}>
                      <label style={{ fontSize: '10px', opacity: 0.85 }}>Step #{idx + 1} Badge Size:</label>
                      <input 
                        type="range" 
                        min="16" 
                        max="50" 
                        step="2" 
                        value={(typeof item === 'object' && item !== null && item.iconSize) ? item.iconSize : 26} 
                        onChange={(e) => {
                          const currentItems = [...(activeSlide.items || [])];
                          const updatedItem = typeof currentItems[idx] === 'string' ? { label: currentItems[idx], iconSize: Number(e.target.value) } : { ...currentItems[idx], iconSize: Number(e.target.value) };
                          currentItems[idx] = updatedItem;
                          onUpdateSlide(activeSlide.id, 'items', currentItems);
                        }} 
                        style={{ width: '90px' }}
                        title="Individual Step Badge Size"
                      />
                    </div>
                  </div>
                );
              })}
              <button 
                type="button"
                className="btn-secondary" 
                onClick={() => {
                  const currentItems = [...(activeSlide.items || []), { label: 'New step text...' }];
                  onUpdateSlide(activeSlide.id, 'items', currentItems);
                }}
              >
                + Add Step
              </button>
            </div>
          ) : (activeSlide.type === 'icon_list' || activeSlide.type === 'dark_results' || activeSlide.type === 'checklist') ? (() => {
            const defaultItems = activeSlide.type === 'checklist' ? [
              { icon: 'CheckCircle2', label: 'Automated lead qualification' },
              { icon: 'CheckCircle2', label: 'Instant CRM synchronization' },
              { icon: 'CheckCircle2', label: 'Real-time notifications sent to Slack' }
            ] : activeSlide.type === 'dark_results' ? [
              { icon: 'TrendingUp', label: '80% Reduction in First Response Time' },
              { icon: 'Target', label: '100% Leads Captured & Qualified' },
              { icon: 'Award', label: '15+ Hours Saved Per Team Member Weekly' }
            ] : [
              { icon: 'DollarSign', label: 'Revenue is lost' },
              { icon: 'Clock', label: 'Response time is slow' },
              { icon: 'Users', label: 'Team spends hours on repetitive work' }
            ];

            const currentItemsList = activeSlide.items || defaultItems;

            return (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '8px', backgroundColor: 'var(--grid)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <label style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)' }}>
                      Intro / Description Line (Optional text before items)
                    </label>
                    {activeSlide.content && (
                      <button 
                        type="button" 
                        onClick={() => onUpdateSlide(activeSlide.id, 'content', '')}
                        style={{ fontSize: '9px', color: 'red', border: 'none', background: 'none', cursor: 'pointer', textDecoration: 'underline' }}
                      >
                        Clear Text
                      </button>
                    )}
                  </div>
                  <textarea 
                    rows="2"
                    value={activeSlide.content || ''} 
                    onChange={(e) => onUpdateSlide(activeSlide.id, 'content', e.target.value)}
                    placeholder="e.g. Here are the key points to keep in mind..."
                    style={{ fontSize: '11px', padding: '6px', width: '100%', boxSizing: 'border-box' }} 
                  />
                </div>

                {/* Global Icon Size Slider */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '8px', backgroundColor: 'var(--grid)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <label style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)' }}>
                      📐 Global Icon Size (All Icons Together): {activeSlide.globalIconSize || 100}%
                    </label>
                    {(activeSlide.globalIconSize && activeSlide.globalIconSize !== 100) && (
                      <button 
                        type="button"
                        onClick={() => onUpdateSlide(activeSlide.id, 'globalIconSize', 100)}
                        style={{ fontSize: '9px', background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', textDecoration: 'underline' }}
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <input 
                    type="range" 
                    min="50" 
                    max="200" 
                    step="5" 
                    value={activeSlide.globalIconSize || 100} 
                    onChange={(e) => onUpdateSlide(activeSlide.id, 'globalIconSize', Number(e.target.value))} 
                  />
                </div>

                {/* ⚡ Quick Bulk Paste Items (Auto-Fill Icons) */}
                <div style={{
                  padding: '10px 12px',
                  backgroundColor: 'rgba(77, 7, 16, 0.04)',
                  borderRadius: '10px',
                  border: '1.5px solid var(--primary)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px'
                }}>
                  <label style={{ fontSize: '11px', fontWeight: '800', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    ⚡ Quick Bulk Paste Items (Auto-Fill Icons)
                  </label>
                  <p style={{ fontSize: '10px', color: 'var(--muted)', margin: 0, lineHeight: 1.3 }}>
                    Paste items below (1 per line). Icons will auto-fill automatically!
                  </p>
                  <textarea 
                    rows="4"
                    placeholder={"Missing PO\nPartial delivery\nVendor mismatch\nDuplicate invoice\nInconsistent records"}
                    value={bulkListText}
                    onChange={(e) => setBulkListText(e.target.value)}
                    style={{
                      fontSize: '11px',
                      fontFamily: 'monospace',
                      padding: '6px 8px',
                      borderRadius: '6px',
                      border: '1px solid var(--border)',
                      lineHeight: '1.3',
                      width: '100%',
                      boxSizing: 'border-box'
                    }}
                  />
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    <button 
                      type="button"
                      className="btn-primary"
                      onClick={() => handleParseBulkListItems()}
                      style={{ flex: 1, padding: '5px 8px', fontSize: '11px' }}
                    >
                      ✨ Convert & Auto-Fill Items & Icons
                    </button>
                    {bulkListText && (
                      <button 
                        type="button"
                        className="btn-secondary"
                        onClick={() => setBulkListText('')}
                        style={{ padding: '5px 8px', fontSize: '10px', color: '#D9534F' }}
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: '2px' }}>
                    <span style={{ fontSize: '9px', color: 'var(--muted)', fontWeight: 'bold', width: '100%' }}>Sample Preset:</span>
                    <button
                      type="button"
                      className="btn-secondary"
                      style={{ fontSize: '9px', padding: '2px 5px' }}
                      onClick={() => {
                        const sample = "Missing PO\nPartial delivery\nVendor mismatch\nDuplicate invoice\nInconsistent records";
                        setBulkListText(sample);
                        handleParseBulkListItems(sample);
                      }}
                    >
                      📋 Missing PO → Vendor mismatch → Duplicate invoice
                    </button>
                  </div>
                </div>

                <label style={{ fontSize: '11px', fontWeight: 'bold' }}>
                  {activeSlide.type === 'checklist' ? 'Checklist Items & Visual Icon Selector' :
                   activeSlide.type === 'dark_results' ? 'Key Results Items & Visual Icon Selector' :
                   'Icon List Items & Visual Icon Selector'}
                </label>
                {currentItemsList.map((item, idx) => {
                  if (!item) item = ''; // fallback to empty string if null
                  const itemLabel = typeof item === 'string' ? item : (item.label || '');
                  const itemIcon = (typeof item === 'object' && item !== null) ? (item.icon || (activeSlide.type === 'checklist' ? 'CheckCircle2' : 'Sparkles')) : 'Sparkles';

                  return (
                    <div key={idx} style={{ padding: '10px', border: '1px solid var(--border)', borderRadius: '10px', backgroundColor: 'var(--grid)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)' }}>Item #{idx + 1}</span>
                        <button 
                          type="button"
                          onClick={() => {
                            const currentItems = [...currentItemsList];
                            currentItems.splice(idx, 1);
                            onUpdateSlide(activeSlide.id, 'items', currentItems);
                          }}
                          style={{ background: 'none', border: 'none', color: 'red', cursor: 'pointer', fontSize: '11px' }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                      <IconPicker 
                        selectedIcon={itemIcon} 
                        onSelectIcon={(newIcon) => {
                          const currentItems = [...currentItemsList];
                          const updatedItem = typeof currentItems[idx] === 'string' ? { label: currentItems[idx], icon: newIcon } : { ...currentItems[idx], icon: newIcon };
                          currentItems[idx] = updatedItem;
                          onUpdateSlide(activeSlide.id, 'items', currentItems);
                        }} 
                        label="Icon" 
                      />
                      <input 
                        type="text" 
                        value={itemLabel} 
                        onChange={(e) => {
                          const currentItems = [...currentItemsList];
                          const updatedItem = typeof currentItems[idx] === 'string' ? { label: e.target.value, icon: itemIcon } : { ...currentItems[idx], label: e.target.value };
                          currentItems[idx] = updatedItem;
                          onUpdateSlide(activeSlide.id, 'items', currentItems);
                        }} 
                        placeholder="Item text..."
                        style={{ fontSize: '12px', padding: '6px', width: '100%', boxSizing: 'border-box' }} 
                      />
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2px' }}>
                        <label style={{ fontSize: '10px', opacity: 0.85 }}>Individual Icon Size:</label>
                        <input 
                          type="range" 
                          min="16" 
                          max="64" 
                          step="2" 
                          value={(typeof item === 'object' && item !== null && item.iconSize) ? item.iconSize : (activeSlide.type === 'checklist' ? 28 : 30)} 
                          onChange={(e) => {
                            const currentItems = [...currentItemsList];
                            const updatedItem = typeof currentItems[idx] === 'string' ? { label: currentItems[idx], icon: itemIcon, iconSize: Number(e.target.value) } : { ...currentItems[idx], iconSize: Number(e.target.value) };
                            currentItems[idx] = updatedItem;
                            onUpdateSlide(activeSlide.id, 'items', currentItems);
                          }} 
                          style={{ width: '90px' }}
                          title="Change size of this single icon"
                        />
                      </div>
                    </div>
                  );
                })}
                <button 
                  type="button"
                  className="btn-secondary" 
                  onClick={() => {
                    const currentItems = [...currentItemsList, { icon: activeSlide.type === 'checklist' ? 'CheckCircle2' : 'Sparkles', label: 'New item text...' }];
                    onUpdateSlide(activeSlide.id, 'items', currentItems);
                  }}
                >
                  + Add Item
                </button>
              </div>
            );
          })() : (activeSlide.type === 'flow' || activeSlide.singleLayout === 'flow_diagram') ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '8px', backgroundColor: 'var(--grid)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)' }}>
                    Intro / Description Line (Optional text before diagram)
                  </label>
                  {activeSlide.content && (
                    <button 
                      type="button" 
                      onClick={() => onUpdateSlide(activeSlide.id, 'content', '')}
                      style={{ fontSize: '9px', color: 'red', border: 'none', background: 'none', cursor: 'pointer', textDecoration: 'underline' }}
                    >
                      Clear Text
                    </button>
                  )}
                </div>
                <textarea 
                  rows="2"
                  value={activeSlide.content || ''} 
                  onChange={(e) => onUpdateSlide(activeSlide.id, 'content', e.target.value)}
                  placeholder="e.g. Here is how our automated lead processing pipeline works:"
                  style={{ fontSize: '11px', padding: '6px', width: '100%', boxSizing: 'border-box' }} 
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '8px', backgroundColor: 'var(--grid)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                <label style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)' }}>Vertical Layout Adjust (Move Diagram Up/Down)</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 'bold', opacity: 0.7, minWidth: '40px' }}>{activeSlide.diagramY !== undefined ? activeSlide.diagramY : 20}px</span>
                  <input 
                    type="range" 
                    min="-200" 
                    max="400" 
                    step="10" 
                    value={activeSlide.diagramY !== undefined ? activeSlide.diagramY : 20} 
                    onChange={(e) => onUpdateSlide(activeSlide.id, 'diagramY', Number(e.target.value))} 
                    style={{ flex: 1 }}
                  />
                  {(activeSlide.diagramY !== undefined && activeSlide.diagramY !== 20) && (
                    <button 
                      type="button"
                      onClick={() => onUpdateSlide(activeSlide.id, 'diagramY', 20)}
                      style={{ fontSize: '9px', background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', textDecoration: 'underline' }}
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              {/* ⚡ Quick Bulk Diagram Text Parser */}
              <div style={{
                padding: '12px',
                backgroundColor: 'rgba(77, 7, 16, 0.04)',
                borderRadius: '12px',
                border: '1.5px solid var(--primary)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={{ fontSize: '12px', fontWeight: '800', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    ⚡ Quick Paste Diagram Steps
                  </label>
                </div>

                <p style={{ fontSize: '11px', color: 'var(--muted)', margin: 0, lineHeight: 1.3 }}>
                  Paste flow steps below (separated by lines or <code>↓</code> / <code>-&gt;</code> arrows). Icons will auto-fill automatically!
                </p>

                <textarea 
                  rows="6"
                  placeholder={"Invoice\n↓\nExtract\n↓\nMatch\n↓\nVerify\n↓\nValidate\n↓\nApprove\n↓\nOracle"}
                  value={bulkFlowText}
                  onChange={(e) => setBulkFlowText(e.target.value)}
                  style={{
                    fontSize: '12px',
                    fontFamily: 'monospace',
                    padding: '8px',
                    borderRadius: '8px',
                    border: '1px solid var(--border)',
                    lineHeight: '1.4',
                    width: '100%',
                    boxSizing: 'border-box'
                  }}
                />

                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  <button 
                    type="button"
                    className="btn-primary"
                    onClick={() => handleParseBulkFlowText()}
                    style={{ flex: 1, padding: '7px 10px', fontSize: '11px' }}
                  >
                    ✨ Convert & Auto-Fill Diagram
                  </button>
                  {bulkFlowText && (
                    <button 
                      type="button"
                      className="btn-secondary"
                      onClick={() => setBulkFlowText('')}
                      style={{ padding: '7px 10px', fontSize: '11px', color: '#D9534F' }}
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Quick Presets */}
                <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: '4px' }}>
                  <span style={{ fontSize: '10px', color: 'var(--muted)', fontWeight: 'bold', width: '100%' }}>Quick Sample Presets:</span>
                  <button
                    type="button"
                    className="btn-secondary"
                    style={{ fontSize: '9px', padding: '3px 6px' }}
                    onClick={() => {
                      const sample = "Invoice\n↓\nValidation\n↓\nSafe          Exception\n↓                ↓\nProcess       Human Review";
                      setBulkFlowText(sample);
                      handleParseBulkFlowText(sample);
                    }}
                  >
                    🌳 Branch Flow (Safe vs Exception)
                  </button>
                  <button
                    type="button"
                    className="btn-secondary"
                    style={{ fontSize: '9px', padding: '3px 6px' }}
                    onClick={() => {
                      const sample = "Invoice\n↓\nExtract\n↓\nMatch\n↓\nVerify\n↓\nValidate\n↓\nApprove\n↓\nOracle";
                      setBulkFlowText(sample);
                      handleParseBulkFlowText(sample);
                    }}
                  >
                    📄 Invoice → Approval → Oracle
                  </button>
                  <button
                    type="button"
                    className="btn-secondary"
                    style={{ fontSize: '9px', padding: '3px 6px' }}
                    onClick={() => {
                      const sample = "WhatsApp Lead -> n8n Automation -> Supabase DB -> Odoo CRM";
                      setBulkFlowText(sample);
                      handleParseBulkFlowText(sample);
                    }}
                  >
                    💬 WhatsApp → n8n → CRM
                  </button>
                </div>
              </div>

              {/* Global Icon Size Slider for Flow Diagram */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '8px', backgroundColor: 'var(--grid)', borderRadius: '8px', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)' }}>
                    📐 Global Icon Size (All Diagram Icons): {activeSlide.globalIconSize || 100}%
                  </label>
                  {(activeSlide.globalIconSize && activeSlide.globalIconSize !== 100) && (
                    <button 
                      type="button"
                      onClick={() => onUpdateSlide(activeSlide.id, 'globalIconSize', 100)}
                      style={{ fontSize: '9px', background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', textDecoration: 'underline' }}
                    >
                      Reset
                    </button>
                  )}
                </div>
                <input 
                  type="range" 
                  min="50" 
                  max="200" 
                  step="5" 
                  value={activeSlide.globalIconSize || 100} 
                  onChange={(e) => onUpdateSlide(activeSlide.id, 'globalIconSize', Number(e.target.value))} 
                />
              </div>

              {/* 🔄 Re-Diagram & Alignment Controls */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '10px', backgroundColor: 'var(--grid)', borderRadius: '10px', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button 
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      const layouts = ['horizontal', 'vertical', 'branched', 'mermaid'];
                      const current = activeSlide.flowLayout || 'horizontal';
                      const nextIdx = (layouts.indexOf(current) + 1) % layouts.length;
                      onUpdateSlide(activeSlide.id, 'flowLayout', layouts[nextIdx]);
                    }}
                    style={{ 
                      flex: 1, 
                      fontSize: '11px', 
                      padding: '8px', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      gap: '6px',
                      fontWeight: '800'
                    }}
                  >
                    🔄 Re-Diagram (Switch Style: {(activeSlide.flowLayout || 'horizontal').toUpperCase()})
                  </button>
                </div>

                {/* Canvas Alignment (Position diagram horizontally) */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)' }}>
                    🎯 Diagram Alignment (Canvas Placement)
                  </label>
                  <div className="mode-toggle" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '4px', padding: '2px' }}>
                    <button 
                      type="button"
                      className={`mode-btn ${(activeSlide.flowAlign === 'left') ? 'active' : ''}`}
                      onClick={() => onUpdateSlide(activeSlide.id, 'flowAlign', 'left')}
                      style={{ fontSize: '10px', padding: '5px' }}
                    >
                      ⬅️ Left
                    </button>
                    <button 
                      type="button"
                      className={`mode-btn ${(!activeSlide.flowAlign || activeSlide.flowAlign === 'center') ? 'active' : ''}`}
                      onClick={() => onUpdateSlide(activeSlide.id, 'flowAlign', 'center')}
                      style={{ fontSize: '10px', padding: '5px' }}
                    >
                      ↔️ Center (Default)
                    </button>
                    <button 
                      type="button"
                      className={`mode-btn ${(activeSlide.flowAlign === 'right') ? 'active' : ''}`}
                      onClick={() => onUpdateSlide(activeSlide.id, 'flowAlign', 'right')}
                      style={{ fontSize: '10px', padding: '5px' }}
                    >
                      ➡️ Right
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 'bold', display: 'block', marginBottom: '6px', color: 'var(--primary)' }}>
                  Flow Diagram Style & Orientation
                </label>
                <div className="mode-toggle" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', padding: '4px' }}>
                  <button 
                    type="button"
                    className={`mode-btn ${(!activeSlide.flowLayout || activeSlide.flowLayout === 'horizontal') ? 'active' : ''}`}
                    onClick={() => onUpdateSlide(activeSlide.id, 'flowLayout', 'horizontal')}
                    style={{ fontSize: '10px', padding: '6px 4px' }}
                  >
                    ↔️ Horizontal
                  </button>
                  <button 
                    type="button"
                    className={`mode-btn ${activeSlide.flowLayout === 'vertical' ? 'active' : ''}`}
                    onClick={() => onUpdateSlide(activeSlide.id, 'flowLayout', 'vertical')}
                    style={{ fontSize: '10px', padding: '6px 4px' }}
                  >
                    ↕️ Vertical
                  </button>
                  <button 
                    type="button"
                    className={`mode-btn ${activeSlide.flowLayout === 'branched' ? 'active' : ''}`}
                    onClick={() => onUpdateSlide(activeSlide.id, 'flowLayout', 'branched')}
                    style={{ fontSize: '10px', padding: '6px 4px' }}
                  >
                    🌳 Branched Tree
                  </button>
                  <button 
                    type="button"
                    className={`mode-btn ${activeSlide.flowLayout === 'mermaid' ? 'active' : ''}`}
                    onClick={() => onUpdateSlide(activeSlide.id, 'flowLayout', 'mermaid')}
                    style={{ fontSize: '10px', padding: '6px 4px' }}
                  >
                    🧜‍♀️ Mermaid Code
                  </button>
                </div>
              </div>

              {/* 1. Horizontal or Vertical Linear Flow Controls */}
              {(!activeSlide.flowLayout || activeSlide.flowLayout === 'horizontal' || activeSlide.flowLayout === 'vertical') && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 'bold' }}>Flow Steps & Visual Icon Selector</label>
                  {(activeSlide.flowNodes || [
                    { label: 'WhatsApp', icon: 'MessageSquare' },
                    { label: 'n8n', icon: 'Workflow' },
                    { label: 'Database(Supabase)', icon: 'Database' },
                    { label: 'CRM(Odoo)', icon: 'Layers' }
                  ]).map((node, idx) => {
                    if (!node) node = {};
                    return (
                    <div key={idx} style={{ padding: '10px', border: '1px solid var(--border)', borderRadius: '10px', backgroundColor: 'var(--grid)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)' }}>Step #{idx + 1}</span>
                        <button 
                          type="button"
                          onClick={() => {
                            const currentNodes = [...(activeSlide.flowNodes || [])];
                            currentNodes.splice(idx, 1);
                            onUpdateSlide(activeSlide.id, 'flowNodes', currentNodes);
                          }}
                          style={{ background: 'none', border: 'none', color: 'red', cursor: 'pointer', fontSize: '11px' }}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                      
                      <IconPicker 
                        selectedIcon={node.icon || 'Sparkles'} 
                        onSelectIcon={(newIcon) => {
                          const currentNodes = [...(activeSlide.flowNodes || [])];
                          currentNodes[idx] = { ...currentNodes[idx], icon: newIcon };
                          onUpdateSlide(activeSlide.id, 'flowNodes', currentNodes);
                        }} 
                        label="Icon" 
                      />
                      
                      <input 
                        type="text" 
                        value={node.label || ''} 
                        onChange={(e) => {
                          const currentNodes = [...(activeSlide.flowNodes || [])];
                          currentNodes[idx] = { ...currentNodes[idx], label: e.target.value };
                          onUpdateSlide(activeSlide.id, 'flowNodes', currentNodes);
                        }} 
                        placeholder="Step label (e.g. WhatsApp, n8n)..."
                        style={{ fontSize: '12px', padding: '6px', width: '100%', boxSizing: 'border-box' }} 
                      />

                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '2px' }}>
                        <input 
                          type="checkbox" 
                          checked={node.isHighlighted || node.type === 'ai'} 
                          onChange={(e) => {
                            const currentNodes = [...(activeSlide.flowNodes || [])];
                            currentNodes[idx] = { ...currentNodes[idx], isHighlighted: e.target.checked };
                            onUpdateSlide(activeSlide.id, 'flowNodes', currentNodes);
                          }} 
                        />
                        <label style={{ fontSize: '10px', fontWeight: '600' }}>Highlight Node (Primary Color / Aura)</label>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2px' }}>
                        <label style={{ fontSize: '10px', opacity: 0.85 }}>Node Icon Size:</label>
                        <input 
                          type="range" 
                          min="16" 
                          max="64" 
                          step="2" 
                          value={node.iconSize || 26} 
                          onChange={(e) => {
                            const currentNodes = [...(activeSlide.flowNodes || [])];
                            currentNodes[idx] = { ...currentNodes[idx], iconSize: Number(e.target.value) };
                            onUpdateSlide(activeSlide.id, 'flowNodes', currentNodes);
                          }} 
                          style={{ width: '90px' }}
                          title="Change icon size for this individual flow node"
                        />
                      </div>

                      <div style={{ display: 'flex', gap: '4px', marginTop: '2px', alignItems: 'center' }}>
                        <input 
                          type="file" 
                          accept="image/*" 
                          onChange={(e) => {
                            const file = e.target.files[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                const currentNodes = [...(activeSlide.flowNodes || [])];
                                currentNodes[idx] = { ...currentNodes[idx], imageUrl: reader.result };
                                onUpdateSlide(activeSlide.id, 'flowNodes', currentNodes);
                              };
                              reader.readAsDataURL(file);
                            }
                          }} 
                          style={{ width: '80px', padding: '0', fontSize: '9px' }} 
                        />
                        <input 
                          type="text" 
                          placeholder="Or Image URL / SVG" 
                          value={node.imageUrl || ''} 
                          onChange={(e) => {
                            const currentNodes = [...(activeSlide.flowNodes || [])];
                            currentNodes[idx] = { ...currentNodes[idx], imageUrl: e.target.value };
                            onUpdateSlide(activeSlide.id, 'flowNodes', currentNodes);
                          }} 
                          style={{ flex: 1, fontSize: '11px', padding: '4px' }} 
                        />
                      </div>
                    </div>
                  );
                  })}
                  <button 
                    type="button"
                    className="btn-secondary" 
                    onClick={() => {
                      const currentNodes = [...(activeSlide.flowNodes || []), { label: 'New Step', icon: 'Sparkles' }];
                      onUpdateSlide(activeSlide.id, 'flowNodes', currentNodes);
                    }}
                  >
                    + Add Flow Step
                  </button>
                </div>
              )}

              {/* 2. Branched Multi-Stage Tree Layout Controls */}
              {activeSlide.flowLayout === 'branched' && (() => {
                const defaultStages = [
                  { title: 'Trigger', nodes: [{ label: 'WhatsApp', icon: 'MessageSquare' }] },
                  { title: 'Orchestrator', nodes: [{ label: 'n8n Automation', icon: 'Workflow' }] },
                  { title: 'Branches', nodes: [
                    { label: 'CRM (Odoo)', icon: 'Layers' },
                    { label: 'ERP System', icon: 'Database' },
                    { label: 'Supabase DB', icon: 'Server' }
                  ] },
                  { title: 'Destination', nodes: [{ label: 'Human Sales Team', icon: 'Users' }] }
                ];

                const stages = activeSlide.flowStages || defaultStages;

                const updateStages = (newStages) => {
                  onUpdateSlide(activeSlide.id, 'flowStages', newStages);
                };

                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)' }}>
                      Multi-Stage Tree & Branch Builder
                    </div>

                    {stages.map((stage, stIdx) => {
                      if (!stage) stage = {};
                      return (
                      <div key={stIdx} style={{ padding: '10px', border: '1px solid var(--border)', borderRadius: '10px', backgroundColor: 'var(--grid)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)' }}>
                            Level #{stIdx + 1}: {stage.title || `Stage ${stIdx + 1}`}
                          </span>
                          {stages.length > 1 && (
                            <button
                              type="button"
                              onClick={() => {
                                const newStages = [...stages];
                                newStages.splice(stIdx, 1);
                                updateStages(newStages);
                              }}
                              style={{ background: 'none', border: 'none', color: 'red', cursor: 'pointer' }}
                              title="Delete this Stage / Level"
                            >
                              <Trash2 size={13} />
                            </button>
                          )}
                        </div>

                        <input 
                          type="text" 
                          value={stage.title || ''} 
                          onChange={(e) => {
                            const newStages = [...stages];
                            newStages[stIdx] = { ...newStages[stIdx], title: e.target.value };
                            updateStages(newStages);
                          }}
                          placeholder="Stage / Level Name..."
                          style={{ fontSize: '11px', padding: '4px 6px' }}
                        />

                        {/* Nodes inside this stage */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '4px' }}>
                          <label style={{ fontSize: '10px', fontWeight: '600', opacity: 0.8 }}>
                            Nodes in Stage #{stIdx + 1} ({stage.nodes ? stage.nodes.length : 0}):
                          </label>
                          {(stage.nodes || []).map((node, nIdx) => {
                            if (!node) node = {};
                            return (
                            <div key={nIdx} style={{ padding: '6px', border: '1px solid var(--border)', borderRadius: '6px', backgroundColor: 'var(--background)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontSize: '10px', fontWeight: 'bold' }}>Node #{nIdx + 1}</span>
                                {(stage.nodes || []).length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const newStages = [...stages];
                                      const newNodes = [...newStages[stIdx].nodes];
                                      newNodes.splice(nIdx, 1);
                                      newStages[stIdx] = { ...newStages[stIdx], nodes: newNodes };
                                      updateStages(newStages);
                                    }}
                                    style={{ background: 'none', border: 'none', color: 'red', cursor: 'pointer' }}
                                  >
                                    <Trash2 size={11} />
                                  </button>
                                )}
                              </div>
                              <input 
                                type="text" 
                                value={node.label || ''} 
                                onChange={(e) => {
                                  const newStages = [...stages];
                                  const newNodes = [...newStages[stIdx].nodes];
                                  newNodes[nIdx] = { ...newNodes[nIdx], label: e.target.value };
                                  newStages[stIdx] = { ...newStages[stIdx], nodes: newNodes };
                                  updateStages(newStages);
                                }}
                                placeholder="Node label..."
                                style={{ fontSize: '11px', padding: '4px' }}
                              />
                              <IconPicker 
                                selectedIcon={node.icon || 'Zap'}
                                onSelectIcon={(icon) => {
                                  const newStages = [...stages];
                                  const newNodes = [...newStages[stIdx].nodes];
                                  newNodes[nIdx] = { ...newNodes[nIdx], icon };
                                  newStages[stIdx] = { ...newStages[stIdx], nodes: newNodes };
                                  updateStages(newStages);
                                }}
                                label="Icon"
                              />
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2px' }}>
                                <label style={{ fontSize: '9px', opacity: 0.85 }}>Icon Size:</label>
                                <input 
                                  type="range" 
                                  min="14" 
                                  max="50" 
                                  step="2" 
                                  value={node.iconSize || 20} 
                                  onChange={(e) => {
                                    const newStages = JSON.parse(JSON.stringify(stages));
                                    newStages[stIdx].nodes[nIdx].iconSize = Number(e.target.value);
                                    updateStages(newStages);
                                  }} 
                                  style={{ width: '80px' }}
                                />
                              </div>
                            </div>
                            );
                          })}
                          <button
                            type="button"
                            className="btn-secondary"
                            style={{ fontSize: '10px', padding: '4px 8px', marginTop: '2px' }}
                            onClick={() => {
                              const newStages = [...stages];
                              const newNodes = [...(newStages[stIdx].nodes || []), { label: `New Node`, icon: 'Zap' }];
                              newStages[stIdx] = { ...newStages[stIdx], nodes: newNodes };
                              updateStages(newStages);
                            }}
                          >
                            + Add Node to Stage #{stIdx + 1}
                          </button>
                        </div>
                      </div>
                      );
                    })}

                    <button
                      type="button"
                      className="btn-secondary"
                      style={{ fontSize: '11px', padding: '8px' }}
                      onClick={() => {
                        const newStages = [...stages, {
                          title: `Stage ${stages.length + 1}`,
                          nodes: [{ label: 'New Step Node', icon: 'Zap' }]
                        }];
                        updateStages(newStages);
                      }}
                    >
                      + Add New Flow Stage / Level
                    </button>
                  </div>
                );
              })()}

              {/* 3. Mermaid Diagram Code Controls */}
              {activeSlide.flowLayout === 'mermaid' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 'bold', color: 'var(--primary)' }}>
                    Mermaid Code Editor
                  </label>
                  <textarea 
                    rows="7"
                    value={activeSlide.mermaidCode !== undefined ? activeSlide.mermaidCode : `graph TD\n  A[WhatsApp Lead] --> B[n8n Automation]\n  B --> C[CRM System]\n  B --> D[ERP Database]\n  B --> E[Supabase AI]\n  C --> F[Human Sales Team]\n  D --> F\n  E --> F`}
                    onChange={(e) => onUpdateSlide(activeSlide.id, 'mermaidCode', e.target.value)}
                    placeholder="Enter Mermaid diagram code here..."
                    style={{ fontFamily: 'monospace', fontSize: '11px', padding: '8px', lineHeight: '1.4' }}
                  />

                  <label style={{ fontSize: '11px', fontWeight: 'bold', marginTop: '4px', color: 'var(--primary)' }}>
                    Quick Branch & Diagram Presets:
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                    <button 
                      type="button" 
                      className="btn-secondary" 
                      style={{ fontSize: '10px', padding: '5px' }}
                      onClick={() => onUpdateSlide(activeSlide.id, 'mermaidCode', `graph TD\n  A[WhatsApp Lead] --> B[n8n Automation]\n  B --> C[CRM System]\n  B --> D[ERP Database]\n  B --> E[Supabase AI]\n  C --> F[Human Sales Team]\n  D --> F\n  E --> F`)}
                    >
                      🌳 Branching Tree
                    </button>
                    <button 
                      type="button" 
                      className="btn-secondary" 
                      style={{ fontSize: '10px', padding: '5px' }}
                      onClick={() => onUpdateSlide(activeSlide.id, 'mermaidCode', `graph LR\n  Inbound[Lead Inbound] --> Classifier{AI Qualifier}\n  Classifier -->|High Intent| VIP[Instant Call]\n  Classifier -->|Standard| Nurture[Email Sequence]\n  Classifier -->|Low Intent| Archive[DB Log]`)}
                    >
                      🔀 Decision Tree Flow
                    </button>
                    <button 
                      type="button" 
                      className="btn-secondary" 
                      style={{ fontSize: '10px', padding: '5px' }}
                      onClick={() => onUpdateSlide(activeSlide.id, 'mermaidCode', `graph TB\n  Client[Frontend App] --> Gateway[API Gateway]\n  Gateway --> Auth[Auth Microservice]\n  Gateway --> Payment[Stripe Gateway]\n  Gateway --> DB[(PostgreSQL)]`)}
                    >
                      🏛️ Architecture Flow
                    </button>
                    <button 
                      type="button" 
                      className="btn-secondary" 
                      style={{ fontSize: '10px', padding: '5px' }}
                      onClick={() => onUpdateSlide(activeSlide.id, 'mermaidCode', `sequenceDiagram\n  autonumber\n  User->>WhatsApp: Sends Message\n  WhatsApp->>n8n: Webhook Trigger\n  n8n->>AI: Analyze Intent\n  AI-->>n8n: Structured Response\n  n8n->>User: Auto Reply`)}
                    >
                      ⏱️ Sequence Flow
                    </button>
                    <button 
                      type="button" 
                      className="btn-secondary" 
                      style={{ fontSize: '10px', padding: '5px' }}
                      onClick={() => onUpdateSlide(activeSlide.id, 'mermaidCode', `graph LR\n  A[Trigger Event] --> B[Process Data]\n  B --> C[Store Result]\n  C -->|Feedback Loop| A`)}
                    >
                      🔄 Cycle / Loop Diagram
                    </button>
                    <button 
                      type="button" 
                      className="btn-secondary" 
                      style={{ fontSize: '10px', padding: '5px' }}
                      onClick={() => onUpdateSlide(activeSlide.id, 'mermaidCode', `mindmap\n  root((Automation Engine))\n    Inbound Channels\n      WhatsApp\n      Email\n      Webhooks\n    Actions\n      CRM Sync\n      Database Log\n      Notification`)}
                    >
                      🧠 Mindmap Tree
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{
                    fontSize: '10px',
                    padding: '3px 8px',
                    backgroundColor: activeSlide.isBulletList ? 'var(--primary)' : undefined,
                    color: activeSlide.isBulletList ? '#FFFFFF' : undefined
                  }}
                  onClick={() => onUpdateSlide(activeSlide.id, 'isBulletList', !activeSlide.isBulletList)}
                >
                  {activeSlide.isBulletList ? '✓ Bullet List: ON' : '• Bullet List: OFF'}
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ fontSize: '10px', padding: '3px 8px' }}
                  onClick={() => {
                    const text = activeSlide.content || '';
                    const lines = text.split('\n');
                    const bulleted = lines.map((line, idx) => {
                      const trimmed = line.trim();
                      if (!trimmed) return line;
                      if (/^[-*•]\s+/.test(trimmed)) return line;
                      if (trimmed.endsWith(':') && idx === 0) return line;
                      return `- ${line}`;
                    }).join('\n');
                    onUpdateSlide(activeSlide.id, 'content', bulleted);
                    onUpdateSlide(activeSlide.id, 'isBulletList', true);
                  }}
                >
                  + Add Bullets (-)
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ fontSize: '10px', padding: '3px 8px', color: '#D9534F' }}
                  onClick={() => {
                    const text = activeSlide.content || '';
                    const lines = text.split('\n');
                    const cleared = lines.map(line => line.replace(/^[-*•]\s+/, '')).join('\n');
                    onUpdateSlide(activeSlide.id, 'content', cleared);
                    onUpdateSlide(activeSlide.id, 'isBulletList', false);
                  }}
                >
                  ✕ Clear Bullets
                </button>
              </div>

              <textarea 
                rows="5"
                value={activeSlide.content || ''} 
                onChange={(e) => onUpdateSlide(activeSlide.id, 'content', e.target.value)}
                placeholder="Write your slide content... (e.g. Intro line ending with :\n- Item 1\n- Item 2)"
              />
            </div>
          )}

          <div style={{ fontSize: '11px', color: 'var(--text)', opacity: 0.8, marginTop: '4px', lineHeight: '1.5' }}>
            <strong>Formatting Tips:</strong><br />
            <code>**bold**</code> • <code>_italic_</code> • <code>__underline__</code> • <code>==highlight==</code><br />
            <strong>Text Colors:</strong> <code>[purple]text[/purple]</code> (options: purple, cyan, orange, coral, aqua)<br />
            <strong>Background Colors:</strong> <code>[bg-cyan]highlight[/bg-cyan]</code>
          </div>
        </div>

        <div className="input-group">
          <label>Add Slide Image</label>
          <input 
            type="file" 
            accept="image/*"
            onChange={(e) => handleImageUpload(e, (val) => onUpdateSlide(activeSlide.id, 'imageUrl', val))}
            style={{ padding: '4px' }}
          />
          <div style={{ display: 'flex', gap: '8px' }}>
            <input 
              type="text" 
              placeholder="Or paste URL here..." 
              value={activeSlide.imageUrl?.startsWith('data:') ? '[ Local Uploaded Image File ]' : (activeSlide.imageUrl || '')}
              readOnly={Boolean(activeSlide.imageUrl?.startsWith('data:'))}
              onChange={(e) => {
                if (!activeSlide.imageUrl?.startsWith('data:')) {
                  onUpdateSlide(activeSlide.id, 'imageUrl', e.target.value);
                }
              }}
              style={{ 
                flex: 1,
                fontStyle: activeSlide.imageUrl?.startsWith('data:') ? 'italic' : 'normal',
                opacity: activeSlide.imageUrl?.startsWith('data:') ? 0.75 : 1
              }}
            />
            {activeSlide.imageUrl && (
              <button 
                type="button"
                className="btn-secondary" 
                style={{ padding: '0 8px', color: 'red', borderColor: 'red', fontSize: '11px', whiteSpace: 'nowrap' }} 
                onClick={() => onUpdateSlide(activeSlide.id, 'imageUrl', '')}
              >
                Clear
              </button>
            )}
          </div>

          {activeSlide.imageUrl && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px', padding: '10px', backgroundColor: 'var(--grid)', borderRadius: '12px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>Image Shape</label>
                <div className="mode-toggle">
                  <button 
                    className={`mode-btn ${(!activeSlide.imageShape || activeSlide.imageShape === 'rectangle') ? 'active' : ''}`}
                    onClick={() => onUpdateSlide(activeSlide.id, 'imageShape', 'rectangle')}
                    style={{ fontSize: '11px', padding: '6px' }}
                  >
                    Rectangle
                  </button>
                  <button 
                    className={`mode-btn ${activeSlide.imageShape === 'square' ? 'active' : ''}`}
                    onClick={() => onUpdateSlide(activeSlide.id, 'imageShape', 'square')}
                    style={{ fontSize: '11px', padding: '6px' }}
                  >
                    Square
                  </button>
                  <button 
                    className={`mode-btn ${activeSlide.imageShape === 'circle' ? 'active' : ''}`}
                    onClick={() => onUpdateSlide(activeSlide.id, 'imageShape', 'circle')}
                    style={{ fontSize: '11px', padding: '6px' }}
                  >
                    Circle
                  </button>
                  <button 
                    className={`mode-btn ${activeSlide.imageShape === 'wide' ? 'active' : ''}`}
                    onClick={() => onUpdateSlide(activeSlide.id, 'imageShape', 'wide')}
                    style={{ fontSize: '11px', padding: '6px' }}
                  >
                    Wide
                  </button>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>Image Size</label>
                <div className="mode-toggle">
                  <button 
                    className={`mode-btn ${activeSlide.imageSize === 'small' ? 'active' : ''}`}
                    onClick={() => onUpdateSlide(activeSlide.id, 'imageSize', 'small')}
                    style={{ fontSize: '11px', padding: '6px' }}
                  >
                    Small
                  </button>
                  <button 
                    className={`mode-btn ${(!activeSlide.imageSize || activeSlide.imageSize === 'medium') ? 'active' : ''}`}
                    onClick={() => onUpdateSlide(activeSlide.id, 'imageSize', 'medium')}
                    style={{ fontSize: '11px', padding: '6px' }}
                  >
                    Medium
                  </button>
                  <button 
                    className={`mode-btn ${activeSlide.imageSize === 'large' ? 'active' : ''}`}
                    onClick={() => onUpdateSlide(activeSlide.id, 'imageSize', 'large')}
                    style={{ fontSize: '11px', padding: '6px' }}
                  >
                    Large
                  </button>
                  <button 
                    className={`mode-btn ${activeSlide.imageSize === 'full' ? 'active' : ''}`}
                    onClick={() => onUpdateSlide(activeSlide.id, 'imageSize', 'full')}
                    style={{ fontSize: '11px', padding: '6px' }}
                  >
                    Full
                  </button>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '11px', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>Object Fit</label>
                <div className="mode-toggle">
                  <button 
                    className={`mode-btn ${(!activeSlide.imageFit || activeSlide.imageFit === 'cover') ? 'active' : ''}`}
                    onClick={() => onUpdateSlide(activeSlide.id, 'imageFit', 'cover')}
                    style={{ fontSize: '11px', padding: '6px' }}
                  >
                    Cover (Crop)
                  </button>
                  <button 
                    className={`mode-btn ${activeSlide.imageFit === 'contain' ? 'active' : ''}`}
                    onClick={() => onUpdateSlide(activeSlide.id, 'imageFit', 'contain')}
                    style={{ fontSize: '11px', padding: '6px' }}
                  >
                    Contain (Fit)
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {mode === 'carousel' && slides.length > 1 && (
          <button className="btn-secondary" style={{ color: 'red', marginTop: '16px' }} onClick={() => onDeleteSlide(activeSlide.id)}>
            <Trash2 size={16} /> Delete Slide
          </button>
        )}
      </div>

      <div className="sidebar-section">
        <h4>Settings & Typography</h4>
        
        <div className="input-group">
          <label>Font Style (Thick / Light Options)</label>
          <select 
            value={activeSlide.fontFamily || brandSettings.fontFamily || 'Cormorant Garamond'} 
            onChange={(e) => {
              const selectedFont = e.target.value;
              onUpdateSlide(activeSlide.id, 'fontFamily', selectedFont);
            }}
          >
            <optgroup label="Light & Elegant Serifs">
              <option value="Cormorant Garamond">Cormorant Garamond (Light Elegant)</option>
              <option value="Bodoni Moda">Bodoni Moda (High Fashion Serif)</option>
            </optgroup>
            <optgroup label="Bold & Thick Display Serifs">
              <option value="DM Serif Display">DM Serif Display (Bold Heavy Serif)</option>
              <option value="Playfair Display">Playfair Display (Bold Luxury Serif)</option>
              <option value="Cinzel">Cinzel (Thick Roman Capital)</option>
            </optgroup>
            <optgroup label="Thick & Modern Sans-Serif">
              <option value="Syne">Syne (Ultra-Bold Modern Display)</option>
              <option value="Montserrat">Montserrat (Extra Bold Sans)</option>
              <option value="Plus Jakarta Sans">Plus Jakarta Sans (Tech Bold Sans)</option>
              <option value="DM Sans">DM Sans (Clean Editorial Sans)</option>
              <option value="Inter">Inter (Minimalist Tech Sans)</option>
            </optgroup>
          </select>
          <button 
            type="button"
            className="btn-secondary" 
            style={{ width: '100%', padding: '5px 8px', fontSize: '11px', marginTop: '6px' }}
            onClick={() => {
              const currentFont = activeSlide.fontFamily || brandSettings.fontFamily || 'Cormorant Garamond';
              updateBrandSetting('fontFamily', currentFont);
              setSlides(prev => prev.map(s => ({ ...s, fontFamily: currentFont })));
            }}
          >
            Apply Selected Font to ALL Slides
          </button>
        </div>

        <div className="input-group">
          <label>Title Font Size Scale</label>
          <div className="font-scale-control">
            <button className="btn-secondary" onClick={() => onUpdateSlide(activeSlide.id, 'titleFontScale', Math.max(0.5, (activeSlide.titleFontScale || 1) - 0.1))}>-</button>
            <span>{(activeSlide.titleFontScale || 1).toFixed(1)}x</span>
            <button className="btn-secondary" onClick={() => onUpdateSlide(activeSlide.id, 'titleFontScale', Math.min(2, (activeSlide.titleFontScale || 1) + 0.1))}>+</button>
          </div>
        </div>

        <div className="input-group">
          <label>Body Content Size Scale</label>
          <div className="font-scale-control">
            <button className="btn-secondary" onClick={() => onUpdateSlide(activeSlide.id, 'bodyFontScale', Math.max(0.5, (activeSlide.bodyFontScale || 1) - 0.1))}>-</button>
            <span>{(activeSlide.bodyFontScale || 1).toFixed(1)}x</span>
            <button className="btn-secondary" onClick={() => onUpdateSlide(activeSlide.id, 'bodyFontScale', Math.min(2, (activeSlide.bodyFontScale || 1) + 0.1))}>+</button>
          </div>
        </div>
      </div>
    </div>
  );
}
