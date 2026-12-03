/**
 * Reusable Theme & Color Token System for LinkedIn Carousel Generator
 * Warm neutral palette with deep burgundy accent, minimal & editorial aesthetic.
 */

export const SLIDE_THEMES = {
  cream: {
    id: 'cream',
    name: 'Cream',
    palette: 'warm_neutral',
    background: '#F4E9E2',
    primaryText: '#241A17',
    headline: '#241A17',
    highlight: '#4D0710',
    smallLabel: '#241A17',
    blob: '#DCC4AB',
    icon: '#4D0710',
    divider: '#4D0710',
    isDark: false
  },
  sand: {
    id: 'sand',
    name: 'Sand',
    palette: 'warm_neutral',
    background: '#DFCAB7',
    primaryText: '#241A17',
    headline: '#241A17',
    highlight: '#4D0710',
    smallLabel: '#241A17',
    blob: '#C8AF9B',
    icon: '#4D0710',
    divider: '#4D0710',
    isDark: false
  },
  dusty_pink: {
    id: 'dusty_pink',
    name: 'Dusty Pink',
    palette: 'warm_neutral',
    background: '#D9C1BA',
    primaryText: '#241A17',
    headline: '#241A17',
    highlight: '#4D0710',
    smallLabel: '#241A17',
    blob: '#CDADA6',
    icon: '#4D0710',
    divider: '#4D0710',
    isDark: false
  },
  burgundy: {
    id: 'burgundy',
    name: 'Burgundy',
    palette: 'warm_neutral',
    background: '#4D0710',
    primaryText: '#F4E9E2',
    headline: '#F4E9E2',
    highlight: '#DCC4AB',
    smallLabel: '#F4E9E2',
    blob: '#C8A49F',
    icon: '#F4E9E2',
    divider: '#F4E9E2',
    isDark: true
  },
  // --- Soft Vintage Palette (4 New Signature Colors) ---
  vintage_cream: {
    id: 'vintage_cream',
    name: 'Vintage Cream (#F9E7C7)',
    palette: 'soft_vintage',
    background: '#F9E7C7',
    primaryText: '#684F48',
    headline: '#684F48',
    highlight: '#684F48',
    smallLabel: '#684F48',
    blob: '#CCD6D6',
    icon: '#684F48',
    divider: '#684F48',
    isDark: false
  },
  ice_blue: {
    id: 'ice_blue',
    name: 'Ice Blue (#D6E9ED)',
    palette: 'soft_vintage',
    background: '#D6E9ED',
    primaryText: '#684F48',
    headline: '#684F48',
    highlight: '#684F48',
    smallLabel: '#684F48',
    blob: '#CCD6D6',
    icon: '#684F48',
    divider: '#684F48',
    isDark: false
  },
  muted_slate: {
    id: 'muted_slate',
    name: 'Muted Slate (#CCD6D6)',
    palette: 'soft_vintage',
    background: '#CCD6D6',
    primaryText: '#684F48',
    headline: '#684F48',
    highlight: '#684F48',
    smallLabel: '#684F48',
    blob: '#D6E9ED',
    icon: '#684F48',
    divider: '#684F48',
    isDark: false
  },
  espresso_dark: {
    id: 'espresso_dark',
    name: 'Espresso Dark (#684F48)',
    palette: 'soft_vintage',
    background: '#684F48',
    primaryText: '#F9E7C7',
    headline: '#F9E7C7',
    highlight: '#D6E9ED',
    smallLabel: '#F9E7C7',
    blob: '#CCD6D6',
    icon: '#F9E7C7',
    divider: '#F9E7C7',
    isDark: true
  },
  // Legacy Aliases for Soft Vintage Theme Keys
  soft_cream: {
    id: 'soft_cream',
    name: 'Vintage Cream',
    palette: 'soft_vintage',
    background: '#F9E7C7',
    primaryText: '#684F48',
    headline: '#684F48',
    highlight: '#684F48',
    smallLabel: '#684F48',
    blob: '#CCD6D6',
    icon: '#684F48',
    divider: '#684F48',
    isDark: false
  },
  vintage_beige: {
    id: 'vintage_beige',
    name: 'Ice Blue',
    palette: 'soft_vintage',
    background: '#D6E9ED',
    primaryText: '#684F48',
    headline: '#684F48',
    highlight: '#684F48',
    smallLabel: '#684F48',
    blob: '#CCD6D6',
    icon: '#684F48',
    divider: '#684F48',
    isDark: false
  },
  dusty_rose: {
    id: 'dusty_rose',
    name: 'Muted Slate',
    palette: 'soft_vintage',
    background: '#CCD6D6',
    primaryText: '#684F48',
    headline: '#684F48',
    highlight: '#684F48',
    smallLabel: '#684F48',
    blob: '#D6E9ED',
    icon: '#684F48',
    divider: '#684F48',
    isDark: false
  },
  muted_lavender: {
    id: 'muted_lavender',
    name: 'Espresso Dark',
    palette: 'soft_vintage',
    background: '#684F48',
    primaryText: '#F9E7C7',
    headline: '#F9E7C7',
    highlight: '#D6E9ED',
    smallLabel: '#F9E7C7',
    blob: '#CCD6D6',
    icon: '#F9E7C7',
    divider: '#F9E7C7',
    isDark: true
  },
  antique_bronze: {
    id: 'antique_bronze',
    name: 'Espresso Dark',
    palette: 'soft_vintage',
    background: '#684F48',
    primaryText: '#F9E7C7',
    headline: '#F9E7C7',
    highlight: '#D6E9ED',
    smallLabel: '#F9E7C7',
    blob: '#CCD6D6',
    icon: '#F9E7C7',
    divider: '#F9E7C7',
    isDark: true
  }
};

export const THEME_PALETTES = {
  warm_neutral: {
    id: 'warm_neutral',
    name: 'Warm Neutral (Default)',
    themes: ['cream', 'sand', 'dusty_pink', 'burgundy']
  },
  soft_vintage: {
    id: 'soft_vintage',
    name: 'Soft Vintage (Updated)',
    themes: ['vintage_cream', 'ice_blue', 'muted_slate', 'espresso_dark']
  }
};

/**
 * Resolves the final computed color tokens for a given slide object.
 * Merges default theme colors with any manual user overrides.
 */
export function getSlideColors(slide = {}, brandSettings = {}) {
  // Determine themeKey (default to cream or slide.themeKey)
  let themeKey = slide.themeKey;

  // Fallback matching if legacy slide has bgColor instead of themeKey
  if (!themeKey && slide.bgColor) {
    const bgUpper = slide.bgColor.toUpperCase();
    if (bgUpper === '#F4E9E2' || bgUpper === '#F8F3ED' || bgUpper === '#FAF5EF') themeKey = 'cream';
    else if (bgUpper === '#DFCAB7' || bgUpper === '#F7EDE7' || bgUpper === '#DCC4AB' || bgUpper === '#EADFD3' || bgUpper === '#E6D9CB') themeKey = 'sand';
    else if (bgUpper === '#D9C1BA' || bgUpper === '#C8A49F' || bgUpper === '#DFD1C7') themeKey = 'dusty_pink';
    else if (bgUpper === '#4D0710' || bgUpper === '#3D1418') themeKey = 'burgundy';
    else if (bgUpper === '#F9E7C7' || bgUpper === '#F1EBE1') themeKey = 'vintage_cream';
    else if (bgUpper === '#D6E9ED' || bgUpper === '#D8C8B5') themeKey = 'ice_blue';
    else if (bgUpper === '#CCD6D6' || bgUpper === '#C49186') themeKey = 'muted_slate';
    else if (bgUpper === '#684F48' || bgUpper === '#726A7E' || bgUpper === '#AC8974') themeKey = 'espresso_dark';
  }

  // Fallback if type is dark_results
  if (!themeKey && (slide.type === 'dark_results' || slide.type === 'highlight')) {
    themeKey = 'burgundy';
  }

  // Default theme fallback
  const baseTheme = SLIDE_THEMES[themeKey] || SLIDE_THEMES.cream;
  const overrides = slide.overrides || {};

  // Compute final tokens
  return {
    themeKey: baseTheme.id,
    background: overrides.background || slide.bgColor || baseTheme.background,
    primaryText: overrides.primaryText || slide.textColor || baseTheme.primaryText,
    headline: overrides.headline || slide.titleColor || baseTheme.headline,
    highlight: overrides.highlight || slide.highlightColor || baseTheme.highlight,
    smallLabel: overrides.smallLabel || slide.labelColor || baseTheme.smallLabel,
    blob: overrides.blob || slide.accentColor || baseTheme.blob,
    icon: overrides.icon || slide.iconColor || baseTheme.icon,
    divider: overrides.divider || slide.dividerColor || baseTheme.divider,
    isDark: baseTheme.isDark || isColorDark(overrides.background || slide.bgColor || baseTheme.background)
  };
}

/**
 * Helper to check if a hex color is dark
 */
export function isColorDark(hexColor) {
  if (!hexColor) return false;
  const hex = hexColor.replace('#', '');
  if (hex.length !== 6) return false;
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness < 128;
}
