---
title: 'Linting Strategy & Implementation Guide'
version: 'v1.0'
last_updated: '2025-10-26'
author: 'LightSpeed Team'
description: 'Comprehensive guide to linting setup, configuration, and automation across LightSpeed WordPress projects'
tags:
    [
        'linting',
        'quality',
        'automation',
        'eslint',
        'stylelint',
        'prettier',
        'markdownlint',
    ]
---

# Linting Strategy & Implementation Guide

This document provides a comprehensive overview of the linting strategy, tools, and automation used across LightSpeed WordPress projects to maintain code quality, consistency, and standards compliance.

## Table of Contents

- [Overview](#overview)
- [Linting Tools](#linting-tools)
- [Configuration Files](#configuration-files)
- [NPM Scripts Integration](#npm-scripts-integration)
- [VS Code Integration](#vs-code-integration)
- [Automation & Git Hooks](#automation--git-hooks)
- [File Type Specific Linting](#file-type-specific-linting)
- [Quality Assurance Workflow](#quality-assurance-workflow)
- [Troubleshooting](#troubleshooting)
- [Related Documentation](#related-documentation)

## Overview

### Philosophy

Our linting strategy follows these core principles:

- **Consistency**: Unified coding standards across all projects
- **Automation**: Lint checks run automatically during development and CI/CD
- **Progressive Enhancement**: Start with basics, add complexity as needed
- **Developer Experience**: Fast feedback with helpful error messages
- **WordPress Standards**: Align with official WordPress coding standards

### Benefits

- 🚀 **Faster Development**: Catch issues early in the development cycle
- 🔒 **Quality Assurance**: Enforce coding standards automatically
- 🤝 **Team Consistency**: Same standards for all team members
- 📚 **Documentation**: Self-documenting code through consistent patterns
- 🔄 **CI/CD Integration**: Prevent bad code from reaching production

## Linting Tools

### Core Linting Tools

| Tool               | Purpose                       | Configuration                | Auto-fix |
| ------------------ | ----------------------------- | ---------------------------- | -------- |
| **ESLint**         | JavaScript/TypeScript linting | `eslint.config.js`           | ✅       |
| **Prettier**       | Code formatting (JS/CSS/etc)  | `prettier.config.js`         | ✅       |
| **markdownlint**   | Markdown linting              | `markdownlint.config.js`     | ✅       |
| **Spectral**       | YAML/JSON linting             | `spectral.config.js`         | ❌       |
| **npmPkgJsonLint** | package.json validation       | `npmpackagejsonlint.config.cjs` | ❌       |
| **AJV**            | JSON schema validation        | WordPress schemas            | ❌       |

### Tool Selection Rationale

#### ESLint for JavaScript/TypeScript

- **Modern flat config** (`eslint.config.js`) for ESLint 9+
- **TypeScript support** with `typescript-eslint`
- **Prettier integration** to avoid formatting conflicts
- **Environment-based configuration** via `.env` variables

#### Prettier for Code Formatting

- **Consistent formatting** across all supported file types (JS, CSS, JSON, MD, etc.)
- **Integration** with ESLint to avoid formatting conflicts
- **Configurable** via environment variables

## Configuration Files

### Modern ESLint Configuration (Flat Config)

```javascript
// eslint.config.js
import 'dotenv/config';
import js from '@eslint/js';
import ts from 'typescript-eslint';
import prettier from 'eslint-plugin-prettier';

const ignoreFolders = process.env.ESLINT_IGNORE
    ? process.env.ESLINT_IGNORE.split(',')
    : [
          'node_modules/**',
          'build/**',
          'dist/**',
          'coverage/**',
          'playwright-report/**',
          'test-results/**',
          'vendor/**',
          '.next/**',
          'logs/**',
      ];

export default [
    js.configs.recommended,
    ...ts.configs.recommended,
    {
        files: ['**/*.{js,jsx,ts,tsx,cjs,mjs}'],
        ignores: ignoreFolders,
        plugins: { prettier },
        rules: {
            'prettier/prettier': 'warn',
        },
    },
];
```

### Environment Configuration

### npm-package-json-lint Configuration & Env Vars

The package JSON lint configuration now lives in `npmpackagejsonlint.config.cjs` (CJS for environment variable access and comments). You can influence rule enforcement via the following environment variables in `.env` (see `.env.example`):

| Variable | Purpose | Default |
|----------|---------|---------|
| `NPMPKGJSONLINT_STRICT_MODE` | Treat `version-format` failures as errors (otherwise warning) | `false` |
| `NPMPKGJSONLINT_NAME_FORMAT` | Severity for `name-format` rule (`error`/`warning`/`off`) | `error` |
| `NPMPKGJSONLINT_REQUIRE_FIELDS` | Master toggle for all required metadata rules | `true` |
| `NPMPKGJSONLINT_REQUIRE_DESCRIPTION` | Require `description` field | `true` |
| `NPMPKGJSONLINT_REQUIRE_REPOSITORY` | Require `repository` field | `true` |
| `NPMPKGJSONLINT_REQUIRE_LICENSE` | Require `license` field | `true` |
| `NPMPKGJSONLINT_REQUIRE_AUTHOR` | Require `author` field | `true` |
| `NPMPKGJSONLINT_REQUIRE_DESCRIPTION` | Require `description` field (granular override) | `true` |
| `NPMPKGJSONLINT_REQUIRE_REPOSITORY` | Require `repository` field (granular override) | `true` |
| `NPMPKGJSONLINT_DISABLE_ORDER` | Disable `prefer-property-order` enforcement | `false` |
| `NPMPKGJSONLINT_IGNORE_PATHS` | Additional comma‑separated paths to ignore | (empty) |

Example script (already defined):

```jsonc
"lint:pkg-json": "npmPkgJsonLint --configFile npmpackagejsonlint.config.cjs ."
```

To temporarily relax ordering while keeping other rules:

```bash
NPMPKGJSONLINT_DISABLE_ORDER=true npm run lint:pkg-json
```

To enforce strict version formatting in CI:

```bash
NPMPKGJSONLINT_STRICT_MODE=true npm run lint:pkg-json
```

Incremental adoption strategy (updated 2025-10-26):

1. Enable required metadata (default) and address any missing fields.
2. Turn on strict version formatting (`NPMPKGJSONLINT_STRICT_MODE=true`).
3. Keep scope validation off until an allowed scope list is defined.
4. License enforcement currently set to a permissive warning for `GPL-3.0-or-later`; raise to `error` after normalization.
5. Use granular overrides (`NPMPKGJSONLINT_REQUIRE_*`) to relax a single field without disabling all requirements.

> The scaffold-related ignores were removed; configuration now assumes real package metadata present.

```bash
# .env - Customize linting behaviour
ESLINT_IGNORE=node_modules/**,build/**,custom-folder/**
PRETTIER_TAB_WIDTH=4
PRETTIER_USE_TABS=false
PRETTIER_PRINT_WIDTH=80
```

### Key Configuration Files

| File                       | Purpose                            | Environment Support  |
| -------------------------- | ---------------------------------- | -------------------- |
| `eslint.config.js`         | ESLint flat configuration          | ✅ `ESLINT_IGNORE`   |
| `prettier.config.js`       | Prettier formatting rules          | ✅ Multiple env vars |
| `.markdownlint.json`       | Markdown linting rules             | ❌                   |
| `.spectral.yaml`           | YAML/JSON schema validation        | ❌                   |
| `.spectral-workflows.yaml` | GitHub Actions workflow validation | ❌                   |

## NPM Scripts Integration

### Core Linting Scripts

```json
{
    "scripts": {
        "lint": "npm run lint:js && npm run lint:yaml && npm run lint:pkg-json",
        "lint:all": "npm run lint && npm run lint:workflows && npm run lint:md",
        "lint:js": "eslint '**/*.{js,jsx,ts,tsx}' --fix",
        "lint:md": "markdownlint '**/*.md' --fix",
        "lint:yaml": "spectral lint '**/*.{yml,yaml}' --ruleset spectral.config.js",
        "lint:workflows": "spectral lint '.github/workflows/*.{yml,yaml}' --ruleset spectral.config.js",
        "lint:pkg-json": "npmPkgJsonLint --configFile npmpackagejsonlint.config.cjs ."
    }
}
```

> **Note:** Stylelint has been retired from this configuration. CSS formatting is handled by Prettier. Individual projects that need CSS-specific linting can add Stylelint as needed.

### Formatting Scripts

```json
{
    "scripts": {
        "format": "npm run format:js",
        "format:js": "prettier '**/*.{js,jsx,ts,tsx}' --write && prettier '**/*.json' --write && eslint '**/*.{js,jsx,ts,tsx}' --fix --format",
        "format:md": "prettier '**/*.md' --write && markdownlint '**/*.md' --fix"
    }
}
```

### Test & Check Scripts

```json
{
    "scripts": {
        "test": "npm run test:js",
        "test:js": "jest --coverage --forceExit --detectOpenHandles",
        "test:schema:theme": "ajv validate -s schemas/wordpress/theme.json -d theme.json --strict=false",
        "test:schema:block": "ajv validate -s schemas/wordpress/block.json -d block.json --strict=false",
        "check": "npm run lint && npm run test"
    }
}
```

### Usage Examples

```bash
# Run all linting (core tools)
npm run lint

# Run comprehensive linting (includes workflows and markdown)
npm run lint:all

# Fix specific file types
npm run lint:js
npm run lint:md

# Format code
npm run format

# Run all checks (lint + test)
npm run check

# Validate WordPress schemas
npm run test:schema:theme
npm run test:schema:block
```

## VS Code Integration

### Recommended Extensions

```json
{
    "recommendations": [
        "esbenp.prettier-vscode",
        "dbaeumer.vscode-eslint",
        "DavidAnson.vscode-markdownlint",
        "stoplight.spectral"
    ]
}
```

### Settings Configuration

The `.vscode/settings.json` file provides:

- **Format on save** for all supported file types
- **ESLint integration** with auto-fix on save
- **File associations** for custom file types
- **Problem matchers** for terminal integration

### Key VS Code Settings

```jsonc
{
    "editor.formatOnSave": true,
    "editor.codeActionsOnSave": {
        "source.fixAll.eslint": true
    },
    "eslint.validate": [
        "javascript",
        "javascriptreact",
        "typescript",
        "typescriptreact"
    ],
    "[css]": {
        "editor.defaultFormatter": "esbenp.prettier-vscode"
    },
    "[scss]": {
        "editor.defaultFormatter": "esbenp.prettier-vscode"
    }
}
```

## Automation & Git Hooks

### Pre-commit Integration

Linting is automated through Git hooks managed by [Husky](./config/workflow-husky.md):

The `.husky/pre-commit` hook runs:

```bash
npm run format && npm run check
```

This ensures:
- All files are formatted consistently (Prettier + ESLint)
- All lint rules pass
- Tests pass before commit

See [HUSKY-PRECOMMITS.md](./HUSKY-PRECOMMITS.md) for full details on pre-commit hook configuration and usage.

### CI/CD Integration

```yaml
# .github/workflows/lint.yml
name: Lint
on: [push, pull_request]
jobs:
    lint:
        runs-on: ubuntu-latest
        steps:
            - uses: actions/checkout@v4
            - uses: actions/setup-node@v4
              with:
                  node-version: '20'
                  cache: 'npm'
            - run: npm ci
            - run: npm run lint:all
```

## File Type Specific Linting

### JavaScript/TypeScript

- **ESLint** with TypeScript support
- **Prettier** integration for formatting
- **WordPress coding standards** alignment
- **Auto-fix** for most issues

**Key Rules:**

- 2-space indentation
- Single quotes for strings
- Semicolons required
- No unused variables
- Consistent naming conventions

### CSS/SCSS

- **Prettier** for consistent formatting
- **Auto-fix** for spacing, quotes, and indentation
- **Support** for CSS, SCSS, and modern CSS syntax

**Key Rules:**

- Consistent indentation (2 spaces)
- Semicolons required
- Single quotes for strings
- Trailing commas where valid

> **Note:** Stylelint has been retired from the default configuration. CSS formatting is handled by Prettier. Projects requiring custom CSS linting rules can add Stylelint as needed.

### Markdown

- **markdownlint** for consistent documentation
- **Auto-fix** for formatting issues
- **Custom rules** for project-specific needs

**Key Rules:**

- Consistent heading styles
- Proper list formatting
- No trailing whitespace
- Consistent link formatting

### YAML

- **Spectral** for schema validation
- **Separate configs** for workflows vs general YAML
- **GitHub Actions** specific validation

### JSON

- **Prettier** for formatting
- **npmPkgJsonLint** for package.json validation
- **Schema validation** where applicable

### JSON Schema Validation for theme.json & block.json

In addition to linting, we **validate WordPress JSON schemas** to catch config errors:

- **Theme JSON:** We validate the repository's `theme.json` against WordPress's official schema (pinned to the version our projects use). Run `npm run test:schema:theme` to check the theme configuration.
- **Block JSON:** Similarly, `block.json` files are validated with the official Block API schema (`npm run test:schema:block`).

These schema tests use [AJV](https://ajv.js.org) under the hood. The schemas are stored in our repo under `schemas/wordpress/` and are **pinned to a specific WP version** for consistency. By pinning, our tests won't suddenly break on a new WP release – we'll update the schema files quarterly or as new WP versions come out.

These schema validations run as part of `npm run check` (and thus in CI). Locally, you can run the specific scripts above to debug schema errors. A failure means the `theme.json` or `block.json` doesn't conform to expected structure, which could lead to runtime errors in WordPress.

> **Note:** Currently, only the LightSpeed **CodeRabbit** agent uses a JSON schema (for frontmatter) – now extended to WP theme and block configs. This proactive testing reduces the chance of invalid config shipping.

## Quality Assurance Workflow

### Development Workflow

1. **Write Code** - Focus on functionality
2. **Save File** - Auto-format and lint on save (VS Code)
3. **Pre-commit** - Automated linting of staged files
4. **Push** - Optional pre-push hooks for comprehensive checks
5. **CI/CD** - Automated linting in GitHub Actions

### Quality Gates

| Stage          | Tools                       | Action on Failure           |
| -------------- | --------------------------- | --------------------------- |
| **Editor**     | ESLint, Prettier, markdownlint | Visual indicators, auto-fix |
| **Pre-commit** | Husky (format + check)      | Block commit                |
| **CI/CD**      | All linting tools + tests   | Block merge                 |

### Manual Quality Checks

```bash
# Quick quality check
npm run lint

# Comprehensive check (includes all file types)
npm run lint:all

# Run full check (lint + test)
npm run check

# Check specific issues
eslint src/components/Button.js
markdownlint README.md
prettier --check src/styles/main.scss

# Validate WordPress schemas
npm run test:schema:theme
npm run test:schema:block
```

## Troubleshooting

### Common Issues

#### ESLint Configuration Errors

```bash
# Check ESLint configuration
npx eslint --print-config src/index.js

# Test specific files
npx eslint src/components/Button.js --debug
```

#### Prettier Conflicts

```bash
# Check for conflicting rules
npx eslint-config-prettier src/index.js
```

#### VS Code Integration Issues

1. **Restart ESLint Server**: Command Palette → "ESLint: Restart ESLint Server"
2. **Check Output Panel**: View → Output → ESLint
3. **Verify Extensions**: Ensure recommended extensions are installed

#### Performance Issues

```bash
# Check ignored patterns
echo $ESLINT_IGNORE

# Verify .gitignore patterns are working
npx eslint --debug
```

### Debugging Steps

1. **Check configuration files** exist and are valid
2. **Verify npm scripts** match current tooling setup
3. **Test individual tools** before combined scripts
4. **Check environment variables** if using custom configs
5. **Review VS Code settings** for editor integration

## Related Documentation

### Configuration Files (Reference Index)

- **[ESLint Configuration](./config/lint-eslint.md)** - Detailed ESLint setup
- **[Prettier Configuration](./config/lint-prettier.md)** - Code formatting setup
- **[Markdownlint Configuration](./config/lint-markdownlint.md)** - Markdown linting rules
- **[Spectral Configuration](./config/workflow-spectral.md)** - YAML/JSON linting configuration

### Automation & Workflows

- **[Husky Configuration](./config/workflow-husky.md)** - Git hooks setup
- **[NPM Scripts Configuration](./config/npm-scripts.md)** - Scripts and automation
- **[CI Metrics](../METRICS.md)** - Metrics collection and telemetry

### VS Code Integration (Reference Index)

- **[VS Code Settings](./config/vscode-settings.md)** - Editor configuration
- **[VS Code MCP](./config/vscode-mcp.md)** - MCP server integration

### Standards & Guidelines

- **[Coding Standards](../.github/instructions/coding-standards.instructions.md)** - Organization-wide standards
- **[WordPress Standards](../.github/instructions/wordpress.instructions.md)** - WordPress-specific guidelines

---

> 💡 **Next Steps:** Configure pre-commit hooks → [HUSKY-PRECOMMITS.md](./HUSKY-PRECOMMITS.md)

---

## Husky Pre-Commit Integration

For details on how linting is enforced before commits, see [HUSKY-PRECOMMITS.md](./HUSKY-PRECOMMITS.md). This document explains how Husky is configured to run linting and other checks automatically, and how to manage or bypass hooks if needed.
