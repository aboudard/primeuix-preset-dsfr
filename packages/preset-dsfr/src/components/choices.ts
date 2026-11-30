import { toggleswitchCss } from '../css/toggleswitch.js';
import type { ComponentTokens, Decide } from './types.js';

/**
 * Case à cocher, bouton radio et interrupteur DSFR. Dans Nora, ils héritent
 * des tokens `formField` (fond gris, trait bas) qui les rendraient
 * illisibles : on leur rend la bordure bleu France sur fond neutre du DSFR.
 */
function base(d: Decide) {
  const border = d('border-action-high-blue-france');
  return {
    background: d('background-default-grey'),
    filledBackground: d('background-default-grey'),
    disabledBackground: d('background-disabled-grey'),
    borderColor: border,
    hoverBorderColor: border,
    focusBorderColor: border,
    checkedBorderColor: border,
    checkedHoverBorderColor: border,
    checkedFocusBorderColor: border,
    checkedDisabledBorderColor: d('border-disabled-grey'),
    invalidBorderColor: d('border-plain-error'),
    shadow: 'none',
  };
}

/** Case à cocher DSFR : carré de 1,5 rem, rayon 0,25 rem, coche blanche. */
export function checkbox(d: Decide): ComponentTokens {
  return {
    root: {
      ...base(d),
      borderRadius: '0.25rem',
      width: '1.5rem',
      height: '1.5rem',
      checkedBackground: d('background-active-blue-france'),
      checkedHoverBackground: d('background-active-blue-france-hover'),
      sm: { width: '1rem', height: '1rem' },
      lg: { width: '2rem', height: '2rem' },
    },
    icon: {
      size: '1rem',
      color: d('text-default-grey'),
      checkedColor: d('text-inverted-blue-france'),
      checkedHoverColor: d('text-inverted-blue-france'),
      disabledColor: d('text-disabled-grey'),
      sm: { size: '0.75rem' },
      lg: { size: '1.25rem' },
    },
  };
}

/** Bouton radio DSFR : cercle de 1,5 rem, pastille bleue de 0,75 rem. */
export function radiobutton(d: Decide): ComponentTokens {
  const dot = d('background-active-blue-france');
  return {
    root: {
      ...base(d),
      width: '1.5rem',
      height: '1.5rem',
      checkedBackground: d('background-default-grey'),
      checkedHoverBackground: d('background-default-grey'),
      sm: { width: '1rem', height: '1rem' },
      lg: { width: '2rem', height: '2rem' },
    },
    icon: {
      size: '0.75rem',
      checkedColor: dot,
      checkedHoverColor: d('background-active-blue-france-hover'),
      disabledColor: d('text-disabled-grey'),
      sm: { size: '0.5rem' },
      lg: { size: '1rem' },
    },
  };
}

/**
 * Interrupteur DSFR (`.fr-toggle`) : piste de 2,5 × 1,5 rem cerclée de bleu,
 * poignée blanche de la hauteur de la piste ; piste bleue une fois activé.
 */
export function toggleswitch(d: Decide): ComponentTokens {
  const border = d('border-action-high-blue-france');
  const white = d('background-default-grey');
  return {
    root: {
      width: '2.5rem',
      height: '1.5rem',
      borderRadius: '0.75rem',
      gap: '0',
      borderWidth: '1px',
      shadow: 'none',
      borderColor: border,
      hoverBorderColor: border,
      checkedBorderColor: border,
      checkedHoverBorderColor: border,
      invalidBorderColor: d('border-plain-error'),
      background: white,
      hoverBackground: white,
      checkedBackground: d('background-active-blue-france'),
      checkedHoverBackground: d('background-active-blue-france-hover'),
      disabledBackground: d('background-disabled-grey'),
    },
    handle: {
      size: 'calc(1.5rem - 2px)',
      background: white,
      hoverBackground: white,
      checkedBackground: white,
      checkedHoverBackground: white,
      disabledBackground: white,
      color: border,
      hoverColor: border,
      checkedColor: border,
      checkedHoverColor: border,
      // Tokens propres au preset (CSS d'appoint).
      borderColor: border,
      disabledBorderColor: d('border-disabled-grey'),
    },
    css: toggleswitchCss,
  };
}
