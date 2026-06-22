/**
 * Design Tokens Index
 * Central export for all design tokens
 * 
 * Usage:
 * import { colors, spacing, radius, typography, breakpoints, motion, stroke } from './design-tokens'
 * 
 * Or individual imports:
 * import { colors } from './design-tokens/colors.js'
 * import { spacing } from './design-tokens/spacing.js'
 */

export { default as colors, colors as colorsTokens } from './colors.js'
export { default as spacing, spacing as spacingTokens } from './spacing.js'
export { default as radius, radius as radiusTokens } from './radius.js'
export { default as typography, typography as typographyTokens } from './typography.js'
export { default as breakpoints, breakpoints as breakpointsTokens } from './breakpoints.js'
export { default as motion, motion as motionTokens } from './motion.js'
export { default as stroke, stroke as strokeTokens } from './stroke.js'

/**
 * Combined tokens object for centralized access
 */
export const tokens = {
  colors: require('./colors.js').default,
  spacing: require('./spacing.js').default,
  radius: require('./radius.js').default,
  typography: require('./typography.js').default,
  breakpoints: require('./breakpoints.js').default,
  motion: require('./motion.js').default,
  stroke: require('./stroke.js').default,
}

export default tokens
