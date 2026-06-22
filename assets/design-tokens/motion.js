/**
 * Motion Tokens
 * Used for animations, transitions, easing
 */

export const motion = {
  // Tooltip timings
  tooltipShowDuration: '120ms',
  tooltipHideDuration: '80ms',
  tooltipRichGraceDuration: '150ms',
  
  // Standard transition timings (from design philosophy)
  hover: '150ms',
  stateTransition: '200ms',
  modalEnter: '300ms',
  
  // Easing functions
  tooltipShowEasing: 'cubic-bezier(0, 0, 0.2, 1)',     // Decelerated
  tooltipHideEasing: 'cubic-bezier(0.4, 0, 1, 1)',     // Accelerated
  easeInOut: 'ease-in-out',
  ease: 'ease',
  easeOut: 'cubic-bezier(0.34, 1.56, 0.64, 1)',        // Modal/Drawer bounce
}

export default motion
