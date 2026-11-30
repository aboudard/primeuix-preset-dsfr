import { buttonCss } from '../css/button.js';
import { SEVERITIES, sev, type ComponentTokens, type Decide } from './types.js';

const focusRing = { color: '{focus.ring.color}', shadow: 'none' };

/**
 * Bouton DSFR (`.fr-btn`).
 *
 * - primaire (défaut) : bleu France plein ;
 * - `outlined` : bouton secondaire DSFR (contour bleu) ;
 * - `severity="secondary"` (plein ou `outlined`) : bouton tertiaire DSFR
 *   (contour gris, texte bleu) ;
 * - `text` : tertiaire sans contour ;
 * - sévérités info / succès / avertissement / danger : couleurs d'action
 *   DSFR correspondantes (hors DSFR, dans l'esprit).
 *
 * Les dimensions retirent la bordure de 1px de Prime pour retrouver les
 * hauteurs DSFR (2,5 / 2 / 3 rem), le DSFR dessinant ses contours en ombre.
 */
export function button(d: Decide): ComponentTokens {
  const hover = d('background-default-grey-hover');
  const active = d('background-default-grey-active');

  const filled = Object.fromEntries(
    Object.entries(SEVERITIES).map(([prime, s]) => {
      const bg = d(sev('background-action-high', s));
      const bgHover = d(sev('background-action-high', s, '-hover'));
      const bgActive = d(sev('background-action-high', s, '-active'));
      const color = d(sev('text-inverted', s));
      return [
        prime,
        {
          background: bg,
          hoverBackground: bgHover,
          activeBackground: bgActive,
          borderColor: bg,
          hoverBorderColor: bgHover,
          activeBorderColor: bgActive,
          color,
          hoverColor: color,
          activeColor: color,
          focusRing,
        },
      ];
    }),
  );

  const outlinedSev = Object.fromEntries(
    Object.entries(SEVERITIES).map(([prime, s]) => [
      prime,
      {
        hoverBackground: hover,
        activeBackground: active,
        borderColor: d(sev('border-action-high', s)),
        color: d(sev('text-default', s)),
      },
    ]),
  );

  const textSev = Object.fromEntries(
    Object.entries(SEVERITIES).map(([prime, s]) => [
      prime,
      {
        hoverBackground: hover,
        activeBackground: active,
        color: d(sev('text-default', s)),
      },
    ]),
  );

  const blue = d('text-action-high-blue-france');
  const tertiaryBorder = d('border-default-grey');
  const grey = d('background-action-high-grey');
  const greyHover = d('background-action-high-grey-hover');
  const greyActive = d('background-action-high-grey-active');

  return {
    root: {
      borderRadius: '{border.radius.none}',
      gap: '0.5rem',
      paddingX: '0.9375rem',
      paddingY: '0.4375rem',
      iconOnlyWidth: '2.5rem',
      fontSize: '1rem',
      sm: {
        fontSize: '0.875rem',
        paddingX: '0.6875rem',
        paddingY: '0.1875rem',
        iconOnlyWidth: '2rem',
      },
      lg: {
        fontSize: '1.125rem',
        paddingX: '1.4375rem',
        paddingY: '0.5625rem',
        iconOnlyWidth: '3rem',
      },
      label: { fontWeight: '500' },
      raisedShadow: '{overlay.popover.shadow}',
      primary: { focusRing },
      secondary: {
        background: 'transparent',
        hoverBackground: hover,
        activeBackground: active,
        borderColor: tertiaryBorder,
        hoverBorderColor: tertiaryBorder,
        activeBorderColor: tertiaryBorder,
        color: blue,
        hoverColor: blue,
        activeColor: blue,
        focusRing,
      },
      ...filled,
      contrast: {
        background: grey,
        hoverBackground: greyHover,
        activeBackground: greyActive,
        borderColor: grey,
        hoverBorderColor: greyHover,
        activeBorderColor: greyActive,
        color: d('text-inverted-grey'),
        hoverColor: d('text-inverted-grey'),
        activeColor: d('text-inverted-grey'),
        focusRing,
      },
    },
    outlined: {
      primary: {
        hoverBackground: hover,
        activeBackground: active,
        borderColor: d('border-action-high-blue-france'),
        color: blue,
      },
      secondary: {
        hoverBackground: hover,
        activeBackground: active,
        borderColor: tertiaryBorder,
        color: blue,
      },
      ...outlinedSev,
      contrast: {
        hoverBackground: hover,
        activeBackground: active,
        borderColor: d('border-action-high-grey'),
        color: d('text-action-high-grey'),
      },
      plain: {
        hoverBackground: hover,
        activeBackground: active,
        borderColor: d('border-action-high-grey'),
        color: d('text-action-high-grey'),
      },
    },
    text: {
      primary: {
        hoverBackground: hover,
        activeBackground: active,
        color: blue,
      },
      secondary: {
        hoverBackground: hover,
        activeBackground: active,
        color: d('text-action-high-grey'),
      },
      ...textSev,
      contrast: {
        hoverBackground: hover,
        activeBackground: active,
        color: d('text-action-high-grey'),
      },
      plain: {
        hoverBackground: hover,
        activeBackground: active,
        color: d('text-action-high-grey'),
      },
    },
    link: { color: blue, hoverColor: blue, activeColor: blue },
    // Tokens propres au preset, lus par le CSS d'appoint.
    disabled: {
      background: d('background-disabled-grey'),
      color: d('text-disabled-grey'),
      borderColor: d('border-disabled-grey'),
    },
    css: buttonCss,
  };
}
