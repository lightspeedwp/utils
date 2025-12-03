---
title: 'WordPress Schema Files'
version: 'v1.0'
last_updated: '2025-11-13'
author: 'LightSpeed'
maintainer: 'Ash Shaw'
description: 'WordPress JSON schema files for theme.json and block.json validation and IDE support.'
tags: ['wordpress', 'schemas', 'validation', 'theme.json', 'block.json']
type: 'reference'
references:
    - 'https://schemas.wp.org/'
    - 'https://github.com/WordPress/gutenberg/tree/trunk/schemas'
    - 'https://developer.wordpress.org/block-editor/reference-guides/block-api/block-metadata/'
    - 'https://developer.wordpress.org/themes/basics/theme-json/'
---

# WordPress Schema Files

This directory contains JSON schema files for WordPress configuration files, specifically for `theme.json` and `block.json`. These schemas enable code editors to provide tooltips, autocomplete suggestions, and validation features.

## File Naming Convention

### Latest Stable (Trunk)

Files without version suffixes represent the **latest stable** release from WordPress trunk:

- `theme.json` - Latest stable theme.json schema
- `block.json` - Latest stable block.json schema

**Source:** `https://schemas.wp.org/trunk/{filename}`

### Version-Specific Schemas

Files with version suffixes (e.g., `-6.8`, `-6.7`, `-6.6`) are tied to specific WordPress releases:

- `theme-6.8.json` - WordPress 6.8 theme.json schema
- `block-6.8.json` - WordPress 6.8 block.json schema
- `theme-6.7.json` - WordPress 6.7 theme.json schema
- `block-6.7.json` - WordPress 6.7 block.json schema
- `theme-6.6.json` - WordPress 6.6 theme.json schema
- `block-6.6.json` - WordPress 6.6 block.json schema

**Source:** `https://schemas.wp.org/wp/{version}/{filename}`

### Experimental Schemas

Experimental schemas from the Gutenberg plugin are not included by default. These schemas are tied to the current version of the Gutenberg plugin and represent features that will become the next stable WordPress version.

If you need experimental schemas, download them from:
`https://github.com/WordPress/gutenberg/tree/trunk/schemas/json`

Label experimental files with `-experimental` suffix (e.g., `theme-experimental.json`, `block-experimental.json`).

## Usage

### In WordPress Projects

Add a `$schema` property to your WordPress JSON files:

**For latest stable (recommended):**

```json
{
  "$schema": "https://schemas.wp.org/trunk/theme.json"
}
```

**For specific WordPress version:**

```json
{
  "$schema": "https://schemas.wp.org/wp/6.8/theme.json"
}
```

**For local development:**

```json
{
  "$schema": "file:///absolute/path/to/schemas/wp/theme.json"
}
```

### Schema Validation with npm Scripts

This project includes npm scripts for automated schema validation:

**Validate against latest stable:**

```bash
npm run test:schema:theme  # Validates theme.json
npm run test:schema:block  # Validates block.json
```

**Validate against specific versions:**

```bash
npm run test:schema:theme:6.8  # WordPress 6.8
npm run test:schema:theme:6.7  # WordPress 6.7
npm run test:schema:theme:6.6  # WordPress 6.6
```

**Run all validation tests:**

```bash
npm run check  # Runs all lint and schema tests
```

## Editor Support

Popular code editors automatically recognise the `$schema` property:

- **Visual Studio Code:** Built-in support
- **PhpStorm:** Built-in support
- **Other Editors:** May require plugins or have varying levels of support

See `.vscode/settings.json` for LightSpeed's recommended VS Code configuration.

## Updating Schemas

Schemas are maintained by the WordPress core team and updated with each release. To update local schema files:

**Latest stable from trunk:**

```bash
curl -fsSL https://schemas.wp.org/trunk/theme.json -o schemas/wp/theme.json
curl -fsSL https://schemas.wp.org/trunk/block.json -o schemas/wp/block.json
```

**Specific version (e.g., 6.8):**

```bash
curl -fsSL https://schemas.wp.org/wp/6.8/theme.json -o schemas/wp/theme-6.8.json
curl -fsSL https://schemas.wp.org/wp/6.8/block.json -o schemas/wp/block-6.8.json
```

## Versioning Strategy

- **Trunk schemas** (`theme.json`, `block.json`) are updated when new stable WordPress releases are published
- **Version-specific schemas** remain frozen to their release version for backwards compatibility
- **Experimental schemas** from Gutenberg are excluded unless explicitly required for development

## References

- [WordPress Schemas Official Site](https://schemas.wp.org/)
- [Gutenberg Schemas Repository](https://github.com/WordPress/gutenberg/tree/trunk/schemas)
- [Block Metadata API Reference](https://developer.wordpress.org/block-editor/reference-guides/block-api/block-metadata/)
- [Theme.json Reference](https://developer.wordpress.org/themes/basics/theme-json/)

## Support

For schema-related issues:

- WordPress Core: [WordPress Support Forums](https://wordpress.org/support/)
- Gutenberg Plugin: [Gutenberg GitHub Issues](https://github.com/WordPress/gutenberg/issues)
- LightSpeed Projects: [GitHub Discussions](https://github.com/orgs/lightspeedwp/discussions)

---

_Last updated: 2025-11-13_
