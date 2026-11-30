import { createComponents } from './index.js';
import type { ComponentCss } from '../css/types.js';

type Tree = Record<string, unknown>;

/** Lit un chemin pointé (`button.root.label.fontWeight`) dans les tokens. */
const at = (tree: unknown, path: string): unknown =>
  path
    .split('.')
    .reduce<unknown>((node, key) => (node as Tree | undefined)?.[key], tree);

/** `dt()` factice : renvoie la variable CSS Prime attendue. */
const dt = (token: string) => `var(--p-${token.replace(/\./g, '-')})`;

const components = createComponents() as Tree;
const css = (name: string) =>
  (at(components, `${name}.css`) as ComponentCss)({ dt });

describe('composants du lot 1', () => {
  it('couvre les 19 composants du lot 1', () => {
    expect(Object.keys(components)).toEqual(
      expect.arrayContaining([
        'button',
        'inputtext',
        'textarea',
        'select',
        'checkbox',
        'radiobutton',
        'toggleswitch',
        'tag',
        'badge',
        'tabs',
        'accordion',
        'breadcrumb',
        'paginator',
        'message',
        'dialog',
        'tooltip',
        'stepper',
        'datatable',
        'fileupload',
      ]),
    );
  });

  it('donne au bouton les dimensions et variantes DSFR', () => {
    expect(at(components, 'button.root.label.fontWeight')).toBe('500');
    expect(at(components, 'button.root.borderRadius')).toBe(
      '{border.radius.none}',
    );
    // 2,5 rem de haut : 0,4375 rem × 2 + 1,5 rem d'interlignage + 2 × 1px.
    expect(at(components, 'button.root.paddingY')).toBe('0.4375rem');
    // `outlined` = bouton secondaire DSFR (contour bleu France).
    expect(at(components, 'button.outlined.primary.borderColor')).toBe(
      'light-dark({blueFrance.800}, {blueFrance.400})',
    );
    // `severity="secondary"` = bouton tertiaire DSFR (contour gris).
    expect(at(components, 'button.root.secondary.background')).toBe(
      'transparent',
    );
    expect(at(components, 'button.root.danger.background')).toBe(
      'light-dark({error.800}, {error.400})',
    );
  });

  it('remplace l’opacité du bouton désactivé par le gris DSFR', () => {
    expect(css('button')).toContain(
      'background: var(--p-button-disabled-background)',
    );
    expect(css('button')).toContain('opacity: 1');
  });

  it('passe le trait bas des champs en rouge en erreur', () => {
    expect(at(components, 'inputtext.root.invalidBorderColor')).toBe(
      'transparent',
    );
    expect(css('inputtext')).toContain(
      '.p-inputtext.p-invalid {\n  box-shadow: var(--p-form-field-invalid-shadow);',
    );
    expect(css('inputtext')).toContain('font-style: italic');
    // Liste déroulante native dans le DSFR : texte indicatif droit.
    expect(css('select')).not.toContain('italic');
  });

  it('dessine le bandeau des alertes par sévérité', () => {
    expect(at(components, 'message.error.band.background')).toBe(
      'light-dark({error.800}, {error.400})',
    );
    expect(at(components, 'message.warn.borderColor')).toBeDefined();
    expect(css('message')).toContain('.p-message-warn {');
    expect(css('message')).toContain('var(--p-message-info-band-background)');
  });

  it('habille les onglets en « dossier »', () => {
    expect(at(components, 'tabs.tab.activeBackground')).toBe(
      'light-dark({grey.0}, {grey.950})',
    );
    expect(at(components, 'tabs.tab.background')).toBe(
      'light-dark({blueFrance.200}, {blueFrance.900})',
    );
    expect(css('tabs')).toContain('.p-tab.p-tab-active');
  });

  it('reprend les couleurs des tags et badges DSFR', () => {
    expect(at(components, 'tag.root.borderRadius')).toBe('1rem');
    expect(at(components, 'badge.success.color')).toBeDefined();
    expect(css('badge')).toContain('text-transform: uppercase');
  });
});

describe('composants en mode pont', () => {
  const bridged = createComponents({ bridge: true }) as Tree;

  it('renvoie les tokens de composant vers les variables décisionnelles', () => {
    expect(at(bridged, 'tabs.tab.background')).toMatch(
      /^var\(--background-action-low-blue-france, /,
    );
    expect(at(bridged, 'message.info.band.background')).toMatch(
      /^var\(--background-flat-info, /,
    );
  });
});
