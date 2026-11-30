import type { DsfrDecisionToken } from '../tokens/generated/index.js';

/** Résout un token décisionnel DSFR en valeur Prime (voir `dsfrDecision`). */
export type Decide = (name: DsfrDecisionToken) => string;

/** Sévérités DSFR disposant de tokens décisionnels dédiés. */
export type DsfrSeverity = 'info' | 'success' | 'warning' | 'error';

/**
 * Correspondance sévérité Prime → sévérité DSFR (`warn` → `warning`,
 * `danger` → `error`).
 */
export const SEVERITIES = {
  info: 'info',
  success: 'success',
  warn: 'warning',
  danger: 'error',
} as const satisfies Record<string, DsfrSeverity>;

/** Tokens de sévérité (`text-default-info`…) construits dynamiquement. */
export const sev = (prefix: string, severity: DsfrSeverity, suffix = '') =>
  `${prefix}-${severity}${suffix}` as DsfrDecisionToken;

/** Tokens d'un composant (structure libre, clés Prime). */
export type ComponentTokens = Record<string, unknown>;
