import { MESSAGE_SEVERITIES, messageCss } from '../css/feedback.js';
import type { DsfrDecisionToken } from '../tokens/generated/index.js';
import type { ComponentTokens, Decide } from './types.js';

/** Famille DSFR de chaque sévérité de Message. */
const FAMILY = {
  info: 'info',
  success: 'success',
  warn: 'warning',
  error: 'error',
  secondary: 'grey',
  contrast: 'blue-france',
} as const satisfies Record<(typeof MESSAGE_SEVERITIES)[number], string>;

/** Texte de la variante `simple` (le DSFR n'en a pas). */
const SIMPLE_TEXT: Record<keyof typeof FAMILY, DsfrDecisionToken> = {
  info: 'text-default-info',
  success: 'text-default-success',
  warn: 'text-default-warning',
  error: 'text-default-error',
  secondary: 'text-mention-grey',
  contrast: 'text-title-blue-france',
};

/**
 * Message → alerte DSFR (`.fr-alert`) : fond neutre, bordure 1px de la
 * couleur de la sévérité, bandeau plein à gauche portant l'icône (CSS
 * d'appoint), texte au corps courant. Variantes `outlined` (bordure seule) et
 * `simple` (texte coloré) sans bandeau.
 */
export function message(d: Decide): ComponentTokens {
  const t = (name: string) => d(name as DsfrDecisionToken);
  const severities = Object.fromEntries(
    MESSAGE_SEVERITIES.map((s) => {
      const f = FAMILY[s];
      return [
        s,
        {
          background: d('background-default-grey'),
          borderColor: t(`border-plain-${f}`),
          color: d('text-default-grey'),
          shadow: 'none',
          closeButton: {
            hoverBackground: d('background-default-grey-hover'),
            focusRing: { color: '{focus.ring.color}', shadow: 'none' },
          },
          outlined: {
            color: d('text-default-grey'),
            borderColor: t(`border-plain-${f}`),
          },
          simple: { color: d(SIMPLE_TEXT[s]) },
          // Tokens propres au preset : bandeau et icône.
          band: {
            background: t(`background-flat-${f}`),
            color: t(`text-inverted-${f}`),
          },
        },
      ];
    }),
  );

  return {
    root: { borderRadius: '{border.radius.none}', borderWidth: '1px' },
    content: {
      padding: '1rem 2.25rem 0.75rem 3.5rem',
      gap: '0.5rem',
      sm: { padding: '0.5rem 2.25rem 0.25rem 3rem' },
      lg: { padding: '1rem 2.25rem 0.75rem 3.5rem' },
    },
    text: {
      fontSize: '1rem',
      fontWeight: '400',
      sm: { fontSize: '1rem' },
      lg: { fontSize: '1.125rem' },
    },
    icon: { size: '1.5rem', sm: { size: '1.5rem' }, lg: { size: '1.5rem' } },
    closeButton: {
      width: '2rem',
      height: '2rem',
      borderRadius: '{border.radius.none}',
      color: d('text-action-high-blue-france'),
    },
    closeIcon: { size: '1rem', sm: { size: '0.875rem' }, lg: { size: '1rem' } },
    outlined: { content: { padding: '0.75rem 2.25rem 0.75rem 1rem' } },
    band: { width: '2.5rem', sm: { width: '2.5rem' } },
    ...severities,
    css: messageCss,
  };
}
