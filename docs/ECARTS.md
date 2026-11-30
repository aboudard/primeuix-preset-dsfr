# Écarts avec le DSFR, composant par composant

Comparaison du rendu PrimeNG + preset au rendu DSFR 1.15 de référence. Pour les voir côte à
côte, lancer la démo (`npm exec nx -- serve demo-ng`) : chaque section affiche le composant
PrimeNG à gauche et, à droite, le HTML DSFR dans une iframe isolée (`apps/demo-ng/public/reference.html`).
Le thème clair / sombre est partagé, `?bridge` charge aussi `dsfr.css` côté PrimeNG.

Légende : **fidèle** (rendu équivalent aux polices près), **approché** (même esprit, structure ou
détail différent), **impossible** (hors de portée des tokens et du CSS d'appoint sans changer le
DOM Prime).

Remarque générale : sans `dsfr.css` (ou sans police Marianne chargée par l'application), le texte
PrimeNG est en arial, la référence en Marianne. Les écarts de largeur de texte en viennent.

## Mécanisme

- Tokens : `packages/preset-dsfr/src/components/<fichier>.ts`, dérivés des tokens décisionnels
  DSFR (`dsfrDecision()`), donc compatibles sombre et pont.
- CSS d'appoint : `packages/preset-dsfr/src/css/<fichier>.ts`, attaché à la clé `css` des tokens du
  composant (primeuix l'ajoute à la fin du style du composant, seulement s'il est utilisé). Il ne
  lit que des variables de tokens (`dt('…')`), y compris des tokens propres au preset
  (`button.disabled.*`, `message.<sévérité>.band.*`, `form.field.invalid.shadow`…).

## Lot 1

| Composant    | Équivalent DSFR      | Statut   | Écarts et raisons                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------ | -------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Button       | `.fr-btn`            | fidèle   | Correspondance des variantes : défaut = primaire, `outlined` = secondaire, `severity="secondary"` (plein ou `outlined`) = tertiaire, `text` = tertiaire sans contour. Hauteurs 2,5 / 2 / 3 rem (padding diminué de la bordure 1px de Prime). Désactivé gris (CSS : Prime utilise l'opacité). Sévérités info / succès / attention / danger : couleurs d'action DSFR, hors DSFR. `help` reste à Nora (pas de couleur d'action DSFR adaptée).                      |
| InputText    | `.fr-input`          | fidèle   | Erreur : trait bas rouge (CSS) au lieu de la bordure complète. La barre verticale du groupe en erreur (`.fr-input-group--error::before`) est hors du champ : à faire par l'application (ou `dsfr.css`). Libellé, texte d'aide et message d'erreur restent à l'application.                                                                                                                                                                                      |
| Textarea     | `textarea.fr-input`  | fidèle   | Idem InputText.                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Select       | `.fr-select`         | approché | Liste Prime (surcouche stylée) au lieu d'un `<select>` natif ; champ identique, texte indicatif droit comme le natif. Chevron PrimeIcons.                                                                                                                                                                                                                                                                                                                       |
| Checkbox     | `.fr-checkbox-group` | fidèle   | Carré 1,5 rem, rayon 0,25 rem, coche PrimeIcons (dessin légèrement différent).                                                                                                                                                                                                                                                                                                                                                                                  |
| RadioButton  | `.fr-radio-group`    | fidèle   | Cercle 1,5 rem, pastille 0,75 rem.                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ToggleSwitch | `.fr-toggle`         | approché | Piste et poignée DSFR ; pas de coche dans la poignée activée ni de libellés d'état « Activé / Désactivé » (DOM Prime).                                                                                                                                                                                                                                                                                                                                          |
| Tag          | `.fr-tag`            | approché | Défaut = tag non cliquable (gris), `secondary` = tag cliquable (bleu France clair) ; sévérités aux couleurs des badges (le tag DSFR n'en a pas). Pas de petite taille (Prime n'en propose pas), ni de tag sélectionnable / supprimable.                                                                                                                                                                                                                         |
| Badge        | `.fr-badge`          | approché | `secondary` = badge par défaut, sévérités = badges DSFR. Pas d'icône de sévérité (le badge DSFR en affiche une). Défaut = bleu France plein, pour les compteurs Prime (sans équivalent DSFR).                                                                                                                                                                                                                                                                   |
| Message      | `.fr-alert`          | approché | Bandeau coloré à gauche et bordure fidèles (CSS). Icône : à fournir (`icon="pi pi-info-circle"`…), dessin PrimeIcons au trait au lieu des icônes pleines DSFR. Pas de titre distinct (texte unique de Prime ; le mettre en gras dans le contenu). `secondary` = gris, `contrast` = bleu France (hors DSFR).                                                                                                                                                     |
| Tabs         | `.fr-tabs`           | fidèle   | Onglets « dossier » (CSS pour raccorder l'onglet actif au cadre du panneau). Ombres de défilement DSFR absentes (boutons de navigation Prime à la place).                                                                                                                                                                                                                                                                                                       |
| Accordion    | `.fr-accordion`      | fidèle   | Chevron PrimeIcons haut / bas au lieu de la flèche DSFR pivotante.                                                                                                                                                                                                                                                                                                                                                                                              |
| Breadcrumb   | `.fr-breadcrumb`     | fidèle   | Pas de repli « Voir le fil d'Ariane » sous 48em (comportement DSFR, à faire par l'application).                                                                                                                                                                                                                                                                                                                                                                 |
| Paginator    | `.fr-pagination`     | fidèle   | Icônes « première / dernière page » PrimeIcons (double chevron) au lieu des chevrons barrés DSFR ; pas de libellés « Précédent / Suivant » en grand écran.                                                                                                                                                                                                                                                                                                      |
| Stepper      | `.fr-stepper`        | approché | Structures différentes : Prime affiche des étapes numérotées cliquables, le DSFR un titre, « Étape x sur n » et une barre segmentée. Le preset reprend les couleurs et la barre de 0,5 rem comme séparateur. Pour un rendu DSFR exact, préférer le composant DSFR.                                                                                                                                                                                              |
| Dialog       | `.fr-modal`          | approché | Marges, titre, fond, ombre et voile fidèles. Bouton de fermeture icône seule (Prime) au lieu de « Fermer ✕ » ; pas de mise en page plein écran sur mobile.                                                                                                                                                                                                                                                                                                      |
| Tooltip      | `.fr-tooltip`        | fidèle   | Couleurs, ombre, corps et marges DSFR ; flèche Prime.                                                                                                                                                                                                                                                                                                                                                                                                           |
| DataTable    | `.fr-table`          | fidèle   | En-tête, traits, cellules et corps DSFR. Ligne sélectionnée : fond bleu France « alt » au lieu du cadre bleu de 2px du DSFR (pseudo-éléments sur les lignes, hors tokens). Paginateur Prime en pied.                                                                                                                                                                                                                                                            |
| FileUpload   | `.fr-upload`         | approché | Le DSFR n'a qu'un `<input type="file">` natif (bouton du navigateur, non restylé). Pour le rendu le plus proche : `mode="basic"` (bouton DSFR), ou un `<input type="file" class="fr-upload">` natif si l'application charge `dsfr.css`. `mode="advanced"` (barre de boutons, zone de dépôt, liste de fichiers) est une extension Prime sans équivalent DSFR, habillée dans l'esprit (cadre gris, zone de dépôt bleue). Libellé et texte d'aide à l'application. |

## Icônes : Remix Icon (DSFR) ↔ PrimeIcons

Le DSFR dessine ses icônes avec Remix Icon (et quelques icônes `fr--…` propres), Prime avec
PrimeIcons. Le preset ne fournit pas d'adaptateur : passer la classe PrimeIcons la plus proche, ou
charger les icônes DSFR (`utility/icons`) et utiliser leurs classes `fr-icon-…` dans les gabarits
Prime qui acceptent une classe d'icône.

| Usage                     | DSFR                                          | PrimeIcons                           |
| ------------------------- | --------------------------------------------- | ------------------------------------ |
| Information               | `fr-icon-info-fill`                           | `pi pi-info-circle`                  |
| Succès                    | `fr-icon-success-fill`                        | `pi pi-check-circle`                 |
| Avertissement             | `fr-icon-warning-fill`                        | `pi pi-exclamation-triangle`         |
| Erreur                    | `fr-icon-error-fill`                          | `pi pi-times-circle`                 |
| Fermer                    | `fr-icon-close-line`                          | `pi pi-times`                        |
| Valider / coche           | `fr-icon-check-line`                          | `pi pi-check`                        |
| Rechercher                | `fr-icon-search-line`                         | `pi pi-search`                       |
| Flèche droite / gauche    | `fr-icon-arrow-right-line` / `-left-line`     | `pi pi-arrow-right` / `-left`        |
| Chevron (listes, accord.) | `fr-icon-arrow-down-s-line`                   | `pi pi-chevron-down`                 |
| Page précédente / suiv.   | `fr-icon-arrow-left-s-line` / `-right-s-line` | `pi pi-angle-left` / `-right`        |
| Première / dernière page  | `fr-icon-arrow-left-s-first-line` / `-last-`  | `pi pi-angle-double-left` / `-right` |
| Téléverser                | `fr-icon-upload-line`                         | `pi pi-upload`                       |
| Télécharger               | `fr-icon-download-line`                       | `pi pi-download`                     |
| Calendrier                | `fr-icon-calendar-line`                       | `pi pi-calendar`                     |
| Accueil                   | `fr-icon-home-4-line`                         | `pi pi-home`                         |
| Utilisateur               | `fr-icon-user-line`                           | `pi pi-user`                         |
| Lien externe              | `fr-icon-external-link-line`                  | `pi pi-external-link`                |

## Lot 2

À faire : DatePicker, MultiSelect, AutoComplete, Tree, TreeSelect, Menu, Menubar, Toast, Splitter,
Drawer… (encore aux couleurs de Nora pour les sévérités, Toast notamment).
