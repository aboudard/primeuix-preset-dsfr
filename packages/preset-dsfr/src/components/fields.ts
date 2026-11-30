import { fieldCss } from '../css/fields.js';
import type { ComponentTokens } from './types.js';

/**
 * Champ en erreur : le DSFR garde le champ sans bordure et passe le trait bas
 * en rouge (CSS d'appoint). La bordure d'erreur sémantique reste utilisée par
 * les cases à cocher et boutons radio.
 */
const noInvalidBorder = { invalidBorderColor: 'transparent' };

export function inputtext(): ComponentTokens {
  return {
    root: noInvalidBorder,
    css: fieldCss('.p-inputtext', '.p-inputtext::placeholder'),
  };
}

export function textarea(): ComponentTokens {
  return {
    root: noInvalidBorder,
    css: fieldCss('.p-textarea', '.p-textarea::placeholder'),
  };
}

export function select(): ComponentTokens {
  return {
    root: noInvalidBorder,
    // `.fr-select` est natif : texte indicatif droit.
    css: fieldCss('.p-select'),
  };
}
