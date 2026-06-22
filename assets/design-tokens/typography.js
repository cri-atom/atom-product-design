/**
 * Typography Tokens
 * Font family, weights, sizes, line heights, letter spacing
 */

export const typography = {
  // Font families
  family: {
    primary: "'Inter', sans-serif",
    titles: "'Inter', sans-serif",
    content: "'Inter', sans-serif",
  },
  
  // Font weights
  weight: {
    regular: '400',
    medium: '500',
    bold: '700',
  },
  
  // Font sizes
  size: {
    displayXL: '4.5rem',      // 72px
    displayL: '4rem',         // 64px
    displayM: '3.5rem',       // 56px
    displayS: '3.25rem',      // 52px
    hugeTitle: '3rem',        // 48px
    h1: '2.75rem',            // 44px
    h2: '2.25rem',            // 36px
    h3: '2rem',               // 32px
    h4: '1.75rem',            // 28px
    heading: '1.5rem',        // 24px
    body: '1.25rem',          // 20px
    caption: '1rem',          // 16px — page titles, labels
    label: '0.75rem',         // 12px — table headers, input labels
    labelSmall: '0.625rem',   // 10px — badges, small text
    footnote: '0.5rem',       // 8px — minimal text
  },
  
  // Line heights
  lineHeight: {
    displayXL: '5.5rem',
    displayL: '5rem',
    displayM: '4.5rem',
    displayS: '4rem',
    hugeTitle: '4rem',
    h1: '3.5rem',
    h2: '3rem',
    h3: '2.5rem',
    h4: '2rem',
    heading: '2rem',
    body: '1.5rem',
    caption: '1.5rem',
    label: '1rem',
    labelSmall: '1rem',
    footnote: '1rem',
  },
  
  // Letter spacing (tracking)
  letterSpacing: {
    default: '0',
    displayXL: '0',
    displayL: '0',
    displayM: '0',
    displayS: '0',
    hugeTitle: '0',
    h1: '0',
    h2: '0',
    h3: '0',
    h4: '0',
    heading: '0',
    body: '0',
    caption: '0',
    label: '0',
    labelSmall: '0',
    footnote: '0',
  },
}

export default typography
