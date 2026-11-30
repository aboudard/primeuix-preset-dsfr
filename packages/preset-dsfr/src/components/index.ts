import type { Preset } from '@primeuix/themes';
import { dsfrDecision, type DecisionOptions } from '../decision.js';
import type { DsfrDecisionToken } from '../tokens/generated/index.js';
import { button } from './button.js';
import { checkbox, radiobutton, toggleswitch } from './choices.js';
import { badge, tag } from './feedback.js';
import { inputtext, select, textarea } from './fields.js';
import { message } from './message.js';
import {
  accordion,
  breadcrumb,
  datatable,
  dialog,
  fileupload,
  paginator,
  stepper,
  tabs,
  tooltip,
} from './navigation.js';

export type ComponentsOptions = DecisionOptions;

/**
 * Surcharges de tokens par composant (clé = nom du composant Prime).
 *
 * Chaque composant est décrit dans `components/<fichier>.ts` ; son CSS
 * d'appoint (`css/<fichier>.ts`) est attaché à la clé `css` de ses tokens et
 * n'utilise que des variables de tokens (`dt()`), ce qui le garde compatible
 * avec le mode sombre et le mode pont. Écarts avec le DSFR : `docs/ECARTS.md`.
 */
export function createComponents(
  options: ComponentsOptions = {},
): NonNullable<Preset['components']> {
  const d = (name: DsfrDecisionToken) => dsfrDecision(name, options);

  // Nora donne aux boutons le rayon des champs : angles droits, comme
  // `.fr-btn`.
  const square = { root: { borderRadius: '{border.radius.none}' } };

  return {
    // Lot 1 : formulaires
    button: button(d),
    splitbutton: square,
    selectbutton: square,
    inputtext: inputtext(),
    textarea: textarea(),
    select: select(),
    checkbox: checkbox(d),
    radiobutton: radiobutton(d),
    toggleswitch: toggleswitch(d),
    // Lot 1 : retours et statuts
    tag: tag(d),
    badge: badge(d),
    message: message(d),
    // Lot 1 : navigation et contenus
    tabs: tabs(d),
    accordion: accordion(d),
    breadcrumb: breadcrumb(d),
    paginator: paginator(d),
    stepper: stepper(d),
    dialog: dialog(d),
    tooltip: tooltip(d),
    datatable: datatable(d),
    fileupload: fileupload(d),
  } as NonNullable<Preset['components']>;
}
