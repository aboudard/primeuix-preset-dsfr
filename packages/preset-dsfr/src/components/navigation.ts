import { dsfrShadow } from '../decision.js';
import {
  accordionCss,
  breadcrumbCss,
  datatableCss,
  dialogCss,
  paginatorCss,
  tabsCss,
  tooltipCss,
} from '../css/navigation.js';
import type { ComponentTokens, Decide } from './types.js';

/**
 * Onglets DSFR (`.fr-tabs`) style « dossier » : onglets bleu France clair,
 * onglet actif blanc avec liseré haut bleu de 2px et bords gris, panneau
 * encadré.
 */
export function tabs(d: Decide): ComponentTokens {
  const grey = d('border-default-grey');
  return {
    tablist: {
      borderWidth: '0',
      background: 'transparent',
      borderColor: grey,
    },
    tab: {
      background: d('background-action-low-blue-france'),
      hoverBackground: d('background-action-low-blue-france-hover'),
      activeBackground: d('background-default-grey'),
      borderWidth: '2px 1px 0 1px',
      borderColor: 'transparent',
      hoverBorderColor: 'transparent',
      activeBorderColor: `${d('border-active-blue-france')} ${grey} ${grey}`,
      color: d('text-action-high-grey'),
      hoverColor: d('text-action-high-grey'),
      activeColor: d('text-active-blue-france'),
      padding: '0.5rem 1rem',
      fontWeight: '700',
      fontSize: '1rem',
      margin: '0 0.25rem',
    },
    tabpanel: {
      background: d('background-default-grey'),
      color: d('text-default-grey'),
      padding: '1rem',
      // Token propre au preset (CSS d'appoint).
      borderColor: grey,
    },
    navButton: { background: d('background-default-grey') },
    activeBar: { height: '0', background: 'transparent' },
    css: tabsCss,
  };
}

/**
 * Accordéon DSFR (`.fr-accordion`) : traits gris entre panneaux, en-tête bleu
 * France en graisse moyenne, fond « open » bleu clair une fois déplié.
 */
export function accordion(d: Decide): ComponentTokens {
  const blue = d('text-action-high-blue-france');
  return {
    panel: { borderWidth: '0 0 1px 0', borderColor: d('border-default-grey') },
    header: {
      color: blue,
      hoverColor: blue,
      activeColor: blue,
      activeHoverColor: blue,
      padding: '0.75rem 1rem',
      fontWeight: '500',
      fontSize: '1rem',
      borderRadius: '0',
      borderWidth: '0',
      borderColor: 'transparent',
      background: 'transparent',
      hoverBackground: d('background-default-grey-hover'),
      activeBackground: d('background-open-blue-france'),
      activeHoverBackground: d('background-open-blue-france-hover'),
      toggleIcon: {
        color: blue,
        hoverColor: blue,
        activeColor: blue,
        activeHoverColor: blue,
      },
      first: { topBorderRadius: '0', borderWidth: '0' },
      last: { bottomBorderRadius: '0', activeBottomBorderRadius: '0' },
    },
    content: {
      borderWidth: '0',
      background: 'transparent',
      color: d('text-default-grey'),
      padding: '1rem 1rem 1.5rem 1rem',
    },
    css: accordionCss,
  };
}

/**
 * Fil d'Ariane DSFR (`.fr-breadcrumb`) : 0,75 rem, gris « mention », liens
 * soulignés, page courante en gris par défaut.
 */
export function breadcrumb(d: Decide): ComponentTokens {
  const mention = d('text-mention-grey');
  return {
    root: { padding: '0', background: 'transparent', gap: '0.25rem' },
    item: {
      color: mention,
      hoverColor: mention,
      borderRadius: '0',
      gap: '0.25rem',
      icon: { color: mention, hoverColor: mention, size: '0.75rem' },
      label: { fontWeight: '400', fontSize: '0.75rem' },
      // Token propre au preset (CSS d'appoint).
      current: { color: d('text-default-grey') },
    },
    separator: { color: mention },
    css: breadcrumbCss,
  };
}

/**
 * Pagination DSFR (`.fr-pagination`) : liens de 2 rem en 0,875 rem, gris
 * d'action ; page courante sur fond bleu France plein.
 */
export function paginator(d: Decide): ComponentTokens {
  const color = d('text-action-high-grey');
  return {
    root: { padding: '0.5rem 0', gap: '1rem', background: 'transparent' },
    navButton: {
      background: 'transparent',
      hoverBackground: d('background-default-grey-hover'),
      selectedBackground: d('background-active-blue-france'),
      color,
      hoverColor: color,
      selectedColor: d('text-inverted-blue-france'),
      width: '2rem',
      height: '2rem',
      borderRadius: '0',
      fontWeight: '400',
      fontSize: '0.875rem',
    },
    currentPageReport: { color, fontSize: '0.875rem' },
    css: paginatorCss,
  };
}

/**
 * Indicateur d'étapes DSFR (`.fr-stepper`) : Prime garde ses pastilles
 * numérotées (approché), reliées par la barre DSFR de 0,5 rem, bleue pour les
 * étapes franchies, grise ensuite.
 */
export function stepper(d: Decide): ComponentTokens {
  return {
    separator: {
      background: d('background-contrast-grey'),
      activeBackground: d('background-active-blue-france'),
      size: '0.5rem',
    },
    stepTitle: {
      color: d('text-mention-grey'),
      activeColor: d('text-title-grey'),
      fontWeight: '700',
      fontSize: '1rem',
    },
    stepNumber: {
      background: d('background-default-grey'),
      activeBackground: d('background-active-blue-france'),
      borderColor: d('border-default-grey'),
      activeBorderColor: d('border-active-blue-france'),
      color: d('text-mention-grey'),
      activeColor: d('text-inverted-blue-france'),
      fontWeight: '700',
    },
  };
}

/**
 * Fenêtre modale DSFR (`.fr-modal`) : marges de 2 rem, titre 1,5 rem gras.
 * Fond, ombre et voile viennent des tokens sémantiques `overlay.modal` et
 * `mask`.
 */
export function dialog(d: Decide): ComponentTokens {
  return {
    root: { borderRadius: '{border.radius.none}' },
    header: { padding: '1rem 2rem', gap: '0.5rem' },
    title: {
      fontSize: '1.5rem',
      fontWeight: '700',
      // Token propre au preset (CSS d'appoint).
      color: d('text-title-grey'),
    },
    content: { padding: '0 2rem 2rem 2rem' },
    footer: { padding: '0 2rem 2rem 2rem', gap: '1rem' },
    css: dialogCss,
  };
}

/** Infobulle DSFR (`.fr-tooltip`) : fond « overlap », texte 0,75 rem. */
export function tooltip(d: Decide): ComponentTokens {
  return {
    root: {
      maxWidth: '24rem',
      padding: '0.5rem',
      borderRadius: '{border.radius.none}',
      fontSize: '0.75rem',
      background: d('background-overlap-grey'),
      color: d('text-default-grey'),
      shadow: dsfrShadow('overlap'),
    },
    css: tooltipCss,
  };
}

/**
 * Tableau DSFR (`.fr-table`) : en-tête gris « alt » souligné de gris
 * appuyé, lignes séparées d'un trait gris, cellules 0,5 × 1 rem en 0,875 rem.
 */
export function datatable(d: Decide): ComponentTokens {
  const contrast = d('border-contrast-grey');
  const title = d('text-title-grey');
  return {
    root: { borderColor: contrast },
    header: {
      background: 'transparent',
      borderColor: contrast,
      color: title,
      padding: '0.5rem 1rem',
    },
    headerCell: {
      background: d('background-alt-grey'),
      hoverBackground: d('background-alt-grey-hover'),
      selectedBackground: d('background-alt-grey'),
      borderColor: d('border-plain-grey'),
      color: title,
      hoverColor: title,
      selectedColor: d('text-active-blue-france'),
      padding: '0.5rem 1rem',
    },
    columnTitle: { fontWeight: '700', fontSize: '0.875rem' },
    row: {
      background: d('background-default-grey'),
      hoverBackground: d('background-default-grey-hover'),
      selectedBackground: d('background-alt-blue-france'),
      color: d('text-default-grey'),
      hoverColor: d('text-default-grey'),
      selectedColor: d('text-default-grey'),
      stripedBackground: d('background-alt-grey'),
    },
    bodyCell: {
      borderColor: contrast,
      padding: '0.5rem 1rem',
      fontWeight: '400',
      fontSize: '0.875rem',
      selectedBorderColor: d('border-active-blue-france'),
    },
    footerCell: { padding: '0.5rem 1rem', borderColor: contrast },
    footer: { padding: '0.5rem 1rem', borderColor: contrast },
    sortIcon: {
      color: d('text-action-high-blue-france'),
      hoverColor: d('text-action-high-blue-france'),
    },
    paginatorTop: { borderColor: contrast },
    paginatorBottom: { borderColor: contrast },
    css: datatableCss,
  };
}

/**
 * Téléversement : le DSFR (`.fr-upload`) n'a qu'un champ natif ; le mode
 * avancé de Prime est habillé dans l'esprit (cadre gris, zone de dépôt
 * surlignée en bleu France, textes 0,875 / 0,75 rem).
 */
export function fileupload(d: Decide): ComponentTokens {
  return {
    root: {
      background: d('background-default-grey'),
      borderColor: d('border-default-grey'),
      color: d('text-default-grey'),
      borderRadius: '{border.radius.none}',
    },
    header: { padding: '1rem', gap: '1rem' },
    content: { highlightBorderColor: d('border-active-blue-france') },
    file: { borderColor: d('border-default-grey') },
    fileName: { fontSize: '0.875rem' },
    fileSize: { color: d('text-mention-grey'), fontSize: '0.75rem' },
  };
}
