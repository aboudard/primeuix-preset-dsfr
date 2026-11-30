import type { ComponentCss } from './types.js';

/** Poignée de l'interrupteur DSFR : disque blanc cerclé de bleu. */
export const toggleswitchCss: ComponentCss = ({ dt }) => `
.p-toggleswitch-handle {
  box-shadow: inset 0 0 0 1px ${dt('toggleswitch.handle.border.color')};
}
.p-toggleswitch.p-disabled .p-toggleswitch-handle {
  box-shadow: inset 0 0 0 1px ${dt('toggleswitch.handle.disabled.border.color')};
}
`;
