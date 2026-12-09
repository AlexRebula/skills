/**
 * ESLint plugin of the library's standards, for the sites that use it. Two rules, each enabled as an error:
 *
 * - `no-table-outside-board`, the table standard (giselle-mui-poc#1090): every table is the `TimelineBoard` list view, used
 *   directly or through a named preset (`PageList`, `AuditLog`, `CmsChangeLog`, `AmortizationTable`). It reports any screen that
 *   drifts back (#1094: the deprecated table APIs are gone, so nothing should be left to migrate).
 * - `no-standalone-dynamic-field`, the form standard (giselle-mui-poc#1187): input goes through `DynamicForm`, never a
 *   `DynamicField` on its own. One form groups the fields that belong together; a control that is alone by nature is a form
 *   with one field. The library's own gate holds this rule for the library (`check-input-boundary`, `standalone-dynamic-field`);
 *   this is how a site holds it, in the lint step it already runs.
 *
 * Both rules are in this one plugin; the example registers it under two names so each rule keeps the name of its standard.
 *
 *   import standards from '@littlebranches/giselle-mui/eslint-plugin';
 *   export default [{
 *     plugins: { 'table-standard': standards, 'form-standard': standards },
 *     rules: {
 *       'table-standard/no-table-outside-board': 'error',
 *       'form-standard/no-standalone-dynamic-field': 'error',
 *     },
 *   }];
 */

const TABLES = new Set(['DataTable', 'DetailsTable']);
const LIBRARY = /^@littlebranches\/giselle-mui(\/|$)/;

/** Whether an import or export reads from the library (any of its subpaths). */
const fromLibrary = (node) =>
  node.source !== null && typeof node.source.value === 'string' && LIBRARY.test(node.source.value);

/** Reports importing `DataTable` or `DetailsTable` from the library, and any `renderDetails` prop. */
const noTableOutsideBoard = {
  meta: {
    type: 'suggestion',
    docs: {
      description:
        'Use the TimelineBoard list view (or a named preset) instead of a bare table or an injected details panel.',
    },
    schema: [],
    messages: {
      table:
        "{{name}} is replaced by the board's list view: use TimelineBoard (flatBoardSource for a list with no groups) or a preset such as PageList or AuditLog.",
      renderDetails:
        'renderDetails is gone: give the board `itemDetails` (the one ItemDetails drawer) instead.',
    },
  },
  create(context) {
    return {
      ImportDeclaration(node) {
        if (!fromLibrary(node)) return;
        for (const specifier of node.specifiers) {
          if (specifier.type === 'ImportSpecifier' && TABLES.has(specifier.imported.name)) {
            context.report({
              node: specifier,
              messageId: 'table',
              data: { name: specifier.imported.name },
            });
          }
        }
      },
      JSXAttribute(node) {
        if (node.name.type === 'JSXIdentifier' && node.name.name === 'renderDetails') {
          context.report({ node, messageId: 'renderDetails' });
        }
      },
    };
  },
};

/**
 * Reports a `DynamicField` taken from the library: imported (`import { DynamicField }`), re-exported (a site's own barrel file,
 * `export { DynamicField } from '@littlebranches/giselle-mui'`), or drawn through a namespace import (`<G.DynamicField>`), and any
 * `<DynamicField>` tag, whatever its import, as the library's gate does. Type-only imports and exports are allowed. Like the gate,
 * it does not follow `require()` or `import()`.
 */
const noStandaloneDynamicField = {
  meta: {
    type: 'suggestion',
    docs: {
      description:
        'Use DynamicForm (one form for the fields that belong together) instead of a DynamicField on its own.',
    },
    schema: [],
    messages: {
      standalone:
        'DynamicField is not used on its own: use DynamicForm. One form groups the fields that belong together; a lone control is a form with one field.',
    },
  },
  create(context) {
    const namespaces = new Set();
    /** Whether an import or export specifier names the library's `DynamicField` as a value. */
    const isField = (specifier, name) =>
      specifier.importKind !== 'type' &&
      specifier.exportKind !== 'type' &&
      name?.name === 'DynamicField';
    return {
      ImportDeclaration(node) {
        if (!fromLibrary(node) || node.importKind === 'type') return;
        for (const specifier of node.specifiers) {
          if (specifier.type === 'ImportNamespaceSpecifier') namespaces.add(specifier.local.name);
          if (specifier.type === 'ImportSpecifier' && isField(specifier, specifier.imported)) {
            context.report({ node: specifier, messageId: 'standalone' });
          }
        }
      },
      ExportNamedDeclaration(node) {
        if (!fromLibrary(node) || node.exportKind === 'type') return;
        for (const specifier of node.specifiers) {
          if (isField(specifier, specifier.local)) {
            context.report({ node: specifier, messageId: 'standalone' });
          }
        }
      },
      JSXOpeningElement(node) {
        const name = node.name;
        const bare = name.type === 'JSXIdentifier' && name.name === 'DynamicField';
        const throughNamespace =
          name.type === 'JSXMemberExpression' &&
          name.object.type === 'JSXIdentifier' &&
          namespaces.has(name.object.name) &&
          name.property.name === 'DynamicField';
        if (bare || throughNamespace) context.report({ node, messageId: 'standalone' });
      },
    };
  },
};

const plugin = {
  meta: { name: '@littlebranches/giselle-mui/eslint-plugin' },
  rules: {
    'no-table-outside-board': noTableOutsideBoard,
    'no-standalone-dynamic-field': noStandaloneDynamicField,
  },
};

export default plugin;
