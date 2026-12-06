/**
 * Converts a design pixel value into container-relative units (cqw).
 *
 * Every page was designed on a fixed mobile artboard. Expressing its
 * measurements through this helper keeps the exact same composition while
 * letting it scale fluidly with the `.design-frame` width on any screen.
 */
export function createDesignUnit(designWidth) {
  return (px) => `${((px / designWidth) * 100).toFixed(3)}cqw`;
}
