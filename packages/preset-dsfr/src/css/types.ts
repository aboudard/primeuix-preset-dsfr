/**
 * CSS d'appoint d'un composant, attaché à la clé `css` de ses tokens :
 * primeuix l'injecte avec le style du composant (et seulement s'il est
 * utilisé). `dt('button.disabled.background')` renvoie la variable CSS du
 * token, ce qui garde le CSS compatible avec le mode pont et le mode sombre.
 */
export type ComponentCss = (helpers: {
  dt: (token: string) => string;
}) => string;
