/**
 * CSS d'appoint global, injecté par la clé `css` du preset.
 *
 * Le CSS propre à un composant est rangé dans `css/<fichier>.ts` et attaché à
 * la clé `css` des tokens de ce composant (voir `components/index.ts`) :
 * primeuix ne l'injecte que si le composant est utilisé. Ce fichier reste
 * pour d'éventuelles règles transverses ; il est vide pour l'instant.
 */
const parts: string[] = [];

export const css = parts.join('\n');
export type { ComponentCss } from './types.js';
