/**
 * Build-time feature flags.
 *
 * Vite inlines `import.meta.env.VITE_*` values, so these comparisons are
 * constant-folded and dead multiplayer code is removed from static builds.
 */
export const MULTIPLAYER_ENABLED = import.meta.env.VITE_MULTIPLAYER !== "false";
