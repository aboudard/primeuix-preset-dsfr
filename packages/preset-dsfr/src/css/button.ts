import type { ComponentCss } from './types.js';

/**
 * Bouton désactivé DSFR : fond et texte gris au lieu de l'opacité réduite de
 * Prime ; variantes contour / texte transparentes avec bordure grise.
 */
export const buttonCss: ComponentCss = ({ dt }) => `
.p-button:disabled,
.p-button.p-disabled {
  opacity: 1;
  background: ${dt('button.disabled.background')};
  border-color: ${dt('button.disabled.background')};
  color: ${dt('button.disabled.color')};
}
.p-button.p-button-outlined:disabled,
.p-button.p-button-outlined.p-disabled {
  background: transparent;
  border-color: ${dt('button.disabled.border.color')};
}
.p-button.p-button-text:disabled,
.p-button.p-button-text.p-disabled,
.p-button.p-button-link:disabled {
  background: transparent;
  border-color: transparent;
}
.p-button-label {
  line-height: 1.5rem;
}
.p-button-lg .p-button-label {
  line-height: 1.75rem;
}
`;
