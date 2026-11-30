import type { ComponentCss } from './types.js';

/**
 * Onglets « dossier » DSFR : le panneau est encadré ; l'onglet actif passe
 * au-dessus du trait haut du panneau pour s'y raccorder.
 */
export const tabsCss: ComponentCss = ({ dt }) => `
.p-tabpanels {
  border: 1px solid ${dt('tabs.tabpanel.border.color')};
  margin-top: -1px;
}
.p-tab.p-tab-active {
  position: relative;
  z-index: 1;
}
`;

/** Accordéon DSFR : trait haut du premier panneau. */
export const accordionCss: ComponentCss = ({ dt }) => `
.p-accordionpanel:first-child {
  border-top: 1px solid ${dt('accordion.panel.border.color')};
}
`;

/** Fil d'Ariane DSFR : liens soulignés, page courante non soulignée. */
export const breadcrumbCss: ComponentCss = ({ dt }) => `
.p-breadcrumb {
  line-height: 1.25rem;
}
.p-breadcrumb-item-link {
  text-decoration: underline;
  text-underline-offset: 0.125rem;
}
.p-breadcrumb-item-link:hover {
  text-decoration-thickness: 2px;
}
.p-breadcrumb-list > li:last-child .p-breadcrumb-item-link,
.p-breadcrumb-item-link[aria-current="page"] {
  text-decoration: none;
  color: ${dt('breadcrumb.item.current.color')};
}
`;

/** Pagination DSFR : alignée à gauche (Prime la centre). */
export const paginatorCss: ComponentCss = () => `
.p-paginator {
  justify-content: flex-start;
}
`;

/** Titre de fenêtre modale DSFR. */
export const dialogCss: ComponentCss = ({ dt }) => `
.p-dialog-title {
  line-height: 2rem;
  color: ${dt('dialog.title.color')};
}
`;

/** Infobulle DSFR : interlignage 1,25 rem. */
export const tooltipCss: ComponentCss = () => `
.p-tooltip-text {
  line-height: 1.25rem;
}
`;

/**
 * Tableau DSFR : interlignage 1,5 rem ; en-têtes en 0,875 rem (le token
 * `columnTitle.fontSize` ne vise que le titre des colonnes triables).
 */
export const datatableCss: ComponentCss = ({ dt }) => `
.p-datatable-table {
  line-height: 1.5rem;
}
.p-datatable-thead > tr > th {
  font-size: ${dt('datatable.column.title.font.size')};
}
`;
