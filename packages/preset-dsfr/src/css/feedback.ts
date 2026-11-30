import type { ComponentCss } from './types.js';

/** Tag DSFR : interlignage 1,5 rem (hauteur 2 rem). */
export const tagCss: ComponentCss = () => `
.p-tag {
  line-height: 1.5rem;
}
`;

/** Badge DSFR : capitales. */
export const badgeCss: ComponentCss = () => `
.p-badge {
  text-transform: uppercase;
}
`;

/** Sévérités de Message, dans l'ordre des tokens. */
export const MESSAGE_SEVERITIES = [
  'info',
  'success',
  'warn',
  'error',
  'secondary',
  'contrast',
] as const;

/**
 * Alerte DSFR (`.fr-alert`) : bandeau coloré de 2,5 rem à gauche, icône blanche centrée dans le bandeau, bouton de fermeture
 * en haut à droite. Le bandeau est un dégradé de fond, comme dans le DSFR.
 */
export const messageCss: ComponentCss = ({ dt }) => `
.p-message {
  position: relative;
  background-repeat: no-repeat;
  background-size: ${dt('message.band.width')} 100%;
}
.p-message.p-message-sm {
  background-size: ${dt('message.band.sm.width')} 100%;
}
.p-message .p-message-icon {
  position: absolute;
  top: 1rem;
  left: calc((${dt('message.band.width')} - ${dt('message.icon.size')}) / 2);
}
.p-message.p-message-sm .p-message-icon {
  top: 0.5rem;
  left: calc((${dt('message.band.sm.width')} - ${dt('message.icon.sm.size')}) / 2);
}
.p-message .p-message-close-button {
  position: absolute;
  top: 0.25rem;
  right: 0.25rem;
  color: ${dt('message.close.button.color')};
}
.p-message.p-message-outlined,
.p-message.p-message-simple {
  background-image: none;
}
.p-message.p-message-outlined .p-message-content {
  padding: ${dt('message.outlined.content.padding')};
}
.p-message.p-message-outlined .p-message-icon,
.p-message.p-message-simple .p-message-icon {
  position: static;
  color: inherit;
}
${MESSAGE_SEVERITIES.map(
  (s) => `.p-message-${s} {
  background-image: linear-gradient(0deg, ${dt(`message.${s}.band.background`)}, ${dt(`message.${s}.band.background`)});
}
.p-message-${s} .p-message-icon {
  color: ${dt(`message.${s}.band.color`)};
}`,
).join('\n')}
`;
