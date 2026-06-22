/**
 * Color Tokens
 * Primitive colors + semantic light/dark modes
 * Full color arrays in primitives; key semantic mappings highlighted
 */

// PRIMITIVE COLORS - Full palette
export const colors = {
  // Primitives - all hues from 50 to 950
  primitive: {
    red: {
      50: '#fef3f3', 100: '#ffe2e3', 200: '#ffcaca', 300: '#ffa2a3', 400: '#ff6467',
      500: '#fb2c37', 600: '#e7000b', 700: '#c10008', 800: '#9e0812', 900: '#82181a', 950: '#460808',
    },
    orange: {
      50: '#fff4ed', 100: '#ffdec8', 200: '#ffc8a4', 300: '#ff9d5b', 400: '#ff7c24',
      500: '#ff6600', 600: '#db5700', 700: '#a44200', 800: '#803300', 900: '#5b2400', 950: '#371600',
    },
    amber: {
      50: '#fffbea', 100: '#fff4c6', 200: '#fee685', 300: '#ffd230', 400: '#ffba00',
      500: '#fe9900', 600: '#e17100', 700: '#bb4d00', 800: '#973c00', 900: '#7b3306', 950: '#471901',
    },
    yellow: {
      50: '#fefce8', 100: '#fff9c2', 200: '#fef186', 300: '#ffe020', 400: '#fdc800',
      500: '#f1b100', 600: '#d08800', 700: '#a76000', 800: '#894b00', 900: '#733e0a', 950: '#432005',
    },
    lime: {
      50: '#f8fee7', 100: '#ecfdca', 200: '#d9fa99', 300: '#bbf452', 400: '#9ae600',
      500: '#7dcf00', 600: '#5ea600', 700: '#497d00', 800: '#3c6300', 900: '#35540e', 950: '#192f03',
    },
    emerald: {
      50: '#ecfef6', 100: '#d1fae5', 200: '#a4f4d0', 300: '#5eeab4', 400: '#00d492',
      500: '#00bd7d', 600: '#009966', 700: '#007a56', 800: '#006145', 900: '#004f3b', 950: '#002d21',
    },
    green: {
      50: '#f1fdf4', 100: '#dcfce7', 200: '#b9f8cf', 300: '#7af2a8', 400: '#06df73',
      500: '#00c951', 600: '#00a73d', 700: '#008236', 800: '#0e542c', 900: '#0e542c', 950: '#032e16',
    },
    teal: {
      50: '#f1fdfa', 100: '#cbfbf2', 200: '#97f6e5', 300: '#47ecd5', 400: '#00d5be',
      500: '#00bba7', 600: '#009689', 700: '#00786f', 800: '#00605a', 900: '#0b4f4a', 950: '#022f2e',
    },
    cyan: {
      50: '#ebffff', 100: '#cefafe', 200: '#a3f4fd', 300: '#54eafd', 400: '#00d3f3',
      500: '#00b8db', 600: '#0092b9', 700: '#007595', 800: '#015f79', 900: '#0f4e64', 950: '#053345',
    },
    sky: {
      50: '#f0f9ff', 100: '#dff3fe', 200: '#b9e6ff', 300: '#75d4ff', 400: '#00bcff',
      500: '#00a6f5', 600: '#0084d1', 700: '#0069a9', 800: '#005a8a', 900: '#004a71', 950: '#042f4a',
    },
    blue: {
      50: '#eff6ff', 100: '#dbeaff', 200: '#bfdbff', 300: '#8ec6ff', 400: '#52a2ff',
      500: '#2c7fff', 600: '#165dfc', 700: '#1447e6', 800: '#193cb9', 900: '#1c398e', 950: '#162456',
    },
    indigo: {
      50: '#eef2ff', 100: '#e0e7ff', 200: '#c7d2ff', 300: '#a3b4ff', 400: '#7c86ff',
      500: '#615fff', 600: '#4f39f6', 700: '#432dd7', 800: '#3729ac', 900: '#312c86', 950: '#1e1a4d',
    },
    violet: {
      50: '#f5f3ff', 100: '#ede9ff', 200: '#ddd6ff', 300: '#c5b3ff', 400: '#a684ff',
      500: '#8e51ff', 600: '#8023ff', 700: '#7107e7', 800: '#5d0ec1', 900: '#4d169a', 950: '#2f0d68',
    },
    purple: {
      50: '#faf5ff', 100: '#f3e8ff', 200: '#ead4ff', 300: '#dab2ff', 400: '#c27bff',
      500: '#ad47ff', 600: '#990ffa', 700: '#8200da', 800: '#6e10b1', 900: '#59168b', 950: '#3c0366',
    },
    fuchsia: {
      50: '#fcf5ff', 100: '#fae8ff', 200: '#f6d0ff', 300: '#f4a8ff', 400: '#ed6aff',
      500: '#e12bfb', 600: '#c800df', 700: '#a900b7', 800: '#8a0194', 900: '#731478', 950: '#4b0050',
    },
    pink: {
      50: '#fdf3f8', 100: '#fde7f4', 200: '#fccee8', 300: '#fea5d5', 400: '#fc64b6',
      500: '#f7339a', 600: '#e60076', 700: '#c7005c', 800: '#a3004c', 900: '#861043', 950: '#510324',
    },
    rose: {
      50: '#fff2f2', 100: '#ffe4e6', 200: '#ffccd3', 300: '#ffa0ae', 400: '#ff637f',
      500: '#ff2157', 600: '#ed0040', 700: '#c70036', 800: '#a50036', 900: '#8b0836', 950: '#4d0218',
    },
    gray: {
      50: '#f9fafb', 100: '#f3f4f6', 200: '#e5e7eb', 300: '#d1d5dc', 400: '#99a1af',
      500: '#6a7282', 600: '#4a5565', 700: '#364153', 800: '#1e2939', 900: '#101828', 950: '#030712',
    },
    zinc: {
      50: '#fafafa', 100: '#f4f4f5', 200: '#e4e4e7', 300: '#d4d4d8', 400: '#9f9fa9',
      500: '#71717b', 600: '#52525c', 700: '#3f3f46', 800: '#27272a', 900: '#18181b', 950: '#09090b',
    },
    neutral: {
      0: '#ffffff', 50: '#fafafa', 100: '#f5f5f5', 200: '#e5e5e5', 300: '#d4d4d4',
      400: '#a1a1a1', 500: '#737373', 600: '#525252', 700: '#404040', 800: '#262626', 900: '#171717',
      950: '#0a0a0a', 1000: '#000000',
    },
    stone: {
      50: '#fafaf9', 100: '#f5f5f4', 200: '#e7e5e4', 300: '#d6d3d1', 400: '#a6a09b',
      500: '#79716b', 600: '#57534d', 700: '#44403b', 800: '#292524', 900: '#1c1917', 950: '#0c0a09',
    },
  },

  // SEMANTIC - Light mode (from anti-hallucination-rules.md)
  semantic: {
    light: {
      // Primary CTA
      primary: '#09090b',     // dark (primary button)
      primaryText: '#fafafa', // text on primary button
      
      // Text
      textPrimary: '#18181b',
      textSecondary: '#27272a',
      textMuted: '#52525c',
      
      // Backgrounds
      bgPage: '#fafafa',
      bgContent: '#ffffff',
      
      // Borders
      border: '#d4d4d8',
      borderLight: '#e5e7eb',
      
      // Brand
      brand: '#ff6600',
      
      // Status colors
      success: '#22c55e',
      error: '#ef4444',
      warning: '#f59e0b',
      info: '#3b82f6',
      
      // Tag colors (from guidelines)
      tagSuccessBg: '#ecfef6',
      tagSuccessText: '#006145',
      
      // Filter badge
      filterBadgeBg: '#27272a',
      filterBadgeText: '#ffffff',
    },
    
    dark: {
      // Adjust for dark mode as needed
      primary: '#ffffff',
      primaryText: '#000000',
      textPrimary: '#f5f5f5',
      textSecondary: '#d4d4d4',
      textMuted: '#a1a1a1',
      bgPage: '#0a0a0a',
      bgContent: '#262626',
      border: '#404040',
      brand: '#ff6600',
      success: '#22c55e',
      error: '#ef4444',
      warning: '#f59e0b',
      info: '#3b82f6',
    },
  },
}

export default colors
