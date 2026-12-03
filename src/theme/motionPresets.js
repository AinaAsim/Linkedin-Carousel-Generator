/**
 * Motion & Visual System Configs and Helper Utilities
 * LinkedIn Carousel Generator
 */

export const MOTION_PRESETS = {
  workflow_flow: {
    id: 'workflow_flow',
    name: 'Workflow Data Flow',
    description: 'Nodes appear sequentially with animated connection lines & moving data particles.'
  },
  branch_flow: {
    id: 'branch_flow',
    name: 'Branching Sequence',
    description: 'Input triggers branched parallel paths with traveling data packets.'
  },
  pipeline_flow: {
    id: 'pipeline_flow',
    name: 'Pipeline Processing',
    description: 'Linear assembly line animation with pulsing activity nodes.'
  },
  draw_path: {
    id: 'draw_path',
    name: 'Draw Path Connection',
    description: 'Emphasizes line drawing and directional arrow marker animations.'
  },
  data_flow: {
    id: 'data_flow',
    name: 'Data Particle Flow',
    description: 'Continuous streams of data particles moving along connection paths.'
  },
  node_sequence: {
    id: 'node_sequence',
    name: 'Staggered Node Sequence',
    description: 'Staggered reveal with node glowing ring pulses.'
  },
  pulse: {
    id: 'pulse',
    name: 'Active Node Pulse',
    description: 'Subtle continuous pulse on active processing nodes.'
  },
  stagger: {
    id: 'stagger',
    name: 'Staggered Slide-In',
    description: 'Smooth staggered slide-in for UI elements and text.'
  },
  fade_in: {
    id: 'fade_in',
    name: 'Fade In',
    description: 'Clean subtle opacity fade in.'
  },
  slide_in: {
    id: 'slide_in',
    name: 'Slide In Up',
    description: 'Upward slide-in motion.'
  },
  scale_in: {
    id: 'scale_in',
    name: 'Scale In',
    description: 'Subtle scale-up from 95%.'
  }
};

export const MOTION_SPEEDS = {
  slow: { id: 'slow', name: 'Slow & Gentle', duration: 2.8, stagger: 0.35, particleDuration: 3.5 },
  normal: { id: 'normal', name: 'Balanced (Default)', duration: 1.6, stagger: 0.2, particleDuration: 2.0 },
  fast: { id: 'fast', name: 'Fast & Snappy', duration: 0.9, stagger: 0.1, particleDuration: 1.2 }
};

export const PARTICLE_STYLES = {
  dot: { id: 'dot', name: 'Glowing Dot', size: 6 },
  line: { id: 'line', name: 'Short Beam', size: 14 },
  packet: { id: 'packet', name: 'Data Packet', size: 18 },
  pulse: { id: 'pulse', name: 'Pulsing Ring', size: 10 },
  dash: { id: 'dash', name: 'Moving Dash', size: 8 }
};

export const TECHNICAL_VISUAL_TYPES = {
  standard: {
    id: 'standard',
    name: 'Standard Custom Flow',
    description: 'Uses the flow nodes configured on this slide.'
  },
  ai_automation: {
    id: 'ai_automation',
    name: 'AI Automation Flow',
    subtitle: 'Lead → WhatsApp → n8n → AI Agent → CRM',
    description: 'Real-time inbound lead routing and AI agent response workflow.'
  },
  rag_system: {
    id: 'rag_system',
    name: 'RAG Knowledge Pipeline',
    subtitle: 'Docs → Chunking → Vector DB → Retriever → LLM → Answer',
    description: 'Multi-stage Retrieval-Augmented Generation technical architecture.'
  },
  lead_automation: {
    id: 'lead_automation',
    name: 'Lead Automation Engine',
    subtitle: 'Lead → Qualify → AI Score → Route → Follow-up → Convert',
    description: 'High-conversion automated lead processing pipeline.'
  },
  api_architecture: {
    id: 'api_architecture',
    name: 'API System Architecture',
    subtitle: 'Client → API → n8n → AI → Database → CRM',
    description: 'Full-stack cloud API and database integration architecture.'
  },
  automation_loop: {
    id: 'automation_loop',
    name: 'Continuous Automation Loop',
    subtitle: 'Trigger → Process → AI Decision → Action → Feedback',
    description: 'Self-correcting cyclical feedback loop diagram.'
  },
  '3d_neural': {
    id: '3d_neural',
    name: '3D Neural Network (R3F)',
    subtitle: '3D Interconnected AI Neural Mesh',
    description: 'Sophisticated 3D floating neural network with pulsing energy paths.'
  },
  '3d_nodes': {
    id: '3d_nodes',
    name: '3D Interconnected Nodes',
    subtitle: '3D Cloud Infrastructure Nodes',
    description: 'Orbiting tech stack nodes connected in 3D space.'
  },
  '3d_database': {
    id: '3d_database',
    name: '3D Floating Database',
    subtitle: '3D Vector & Relational Storage',
    description: '3D floating storage cylinders with data synchronization rings.'
  },
  '3d_streams': {
    id: '3d_streams',
    name: '3D Data Streams',
    subtitle: '3D High-Throughput Pipeline',
    description: 'Flowing 3D particle data streams.'
  }
};

/**
 * Get theme-aware particle & animation colors
 */
export const getMotionThemeColors = (colors) => {
  if (!colors) return { particle: '#4D0710', line: '#4D0710', glow: 'rgba(77, 7, 16, 0.25)' };

  const isDark = colors.isDark;
  const particleColor = isDark ? (colors.highlight || '#F4E9E2') : (colors.highlight || '#4D0710');
  const pathColor = isDark ? 'rgba(255, 255, 255, 0.35)' : 'rgba(36, 26, 23, 0.25)';
  const activePathColor = isDark ? (colors.headline || '#FFFFFF') : (colors.headline || '#241A17');
  const glowColor = isDark ? 'rgba(255, 255, 255, 0.25)' : 'rgba(77, 7, 16, 0.18)';

  return {
    particle: particleColor,
    path: pathColor,
    activePath: activePathColor,
    glow: glowColor,
    text: colors.primaryText,
    accent: colors.highlight
  };
};
