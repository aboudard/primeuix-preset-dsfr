import { badgeCss, tagCss } from '../css/feedback.js';
import type { ComponentTokens, Decide } from './types.js';
import { SEVERITIES, sev } from './types.js';

/** Couleurs « contrast » DSFR par sévérité Prime (badges DSFR). */
function contrastSeverities(d: Decide) {
  return Object.fromEntries(
    Object.entries(SEVERITIES).map(([prime, s]) => [
      prime,
      {
        background: d(sev('background-contrast', s)),
        color: d(sev('text-default', s)),
      },
    ]),
  );
}

/**
 * Tag DSFR (`.fr-tag`) : pilule de 2 rem de haut, corps 0,875 rem.
 * - défaut : tag DSFR non cliquable (gris) ;
 * - `secondary` : tag DSFR cliquable (bleu France clair) ;
 * - sévérités : couleurs des badges DSFR (le tag DSFR n'en a pas).
 */
export function tag(d: Decide): ComponentTokens {
  return {
    root: {
      fontSize: '0.875rem',
      fontWeight: '400',
      padding: '0.25rem 0.75rem',
      gap: '0.25rem',
      borderRadius: '1rem',
      roundedBorderRadius: '1rem',
    },
    icon: { size: '0.875rem' },
    primary: {
      background: d('background-contrast-grey'),
      color: d('text-label-grey'),
    },
    secondary: {
      background: d('background-action-low-blue-france'),
      color: d('text-action-high-blue-france'),
    },
    ...contrastSeverities(d),
    contrast: {
      background: d('background-action-high-grey'),
      color: d('text-inverted-grey'),
    },
    css: tagCss,
  };
}

/**
 * Badge DSFR (`.fr-badge`) : capitales grasses, rayon 0,25 rem.
 * - défaut : bleu France plein (compteurs Prime, sans équivalent DSFR) ;
 * - `secondary` : badge DSFR par défaut (gris) ;
 * - sévérités : badges DSFR info / succès / avertissement / erreur.
 */
export function badge(d: Decide): ComponentTokens {
  return {
    root: {
      borderRadius: '0.25rem',
      padding: '0 0.5rem',
      fontSize: '0.875rem',
      fontWeight: '700',
      minWidth: '1.5rem',
      height: '1.5rem',
    },
    dot: { size: '0.5rem' },
    sm: { fontSize: '0.75rem', minWidth: '1.125rem', height: '1.125rem' },
    lg: { fontSize: '1rem', minWidth: '1.75rem', height: '1.75rem' },
    xl: { fontSize: '1.125rem', minWidth: '2rem', height: '2rem' },
    primary: {
      background: d('background-action-high-blue-france'),
      color: d('text-inverted-blue-france'),
    },
    secondary: {
      background: d('background-contrast-grey'),
      color: d('text-default-grey'),
    },
    ...contrastSeverities(d),
    contrast: {
      background: d('background-action-high-grey'),
      color: d('text-inverted-grey'),
    },
    css: badgeCss,
  };
}
