import type { ComponentCss } from './types.js';

/**
 * Champs DSFR (`.fr-input`, `.fr-select`) : trait bas rouge en erreur, gris
 * clair une fois désactivé, texte indicatif en italique.
 *
 * `root` : classe racine Prime du champ ; `placeholder` : sélecteur du texte
 * indicatif à mettre en italique (absent pour la liste déroulante, native
 * dans le DSFR).
 */
export const fieldCss =
  (root: string, placeholder?: string): ComponentCss =>
  ({ dt }) => `
${root}.p-invalid {
  box-shadow: ${dt('form.field.invalid.shadow')};
}
${root}:disabled,
${root}.p-disabled {
  opacity: 1;
  box-shadow: ${dt('form.field.disabled.shadow')};
}
${
  placeholder
    ? `${placeholder} {
  font-style: italic;
}`
    : ''
}
`;
