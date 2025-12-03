---
title: Override Policy for Downstream Repositories
version: v0.2.0
last_updated: 2025-11-12
author: LightSpeed
description: Policy and guidelines for customising or overriding .github defaults in downstream repositories
tags: [governance, policy, overrides, customisation, downstream]
type: policy
status: active
---

# Override Policy for Downstream Repositories

## Purpose

This document defines the policy for downstream repositories to customise or override the defaults provided by the `lightspeedwp/.github` organisation-level repository.

The `.github` repository serves as the **source of truth** for organisation-wide standards, workflows, templates, and automation. However, we recognise that individual projects may have legitimate reasons to deviate from these defaults.

## Guiding Principles

1. **Mandatory by default**: All org-wide defaults are mandatory unless explicitly marked as optional
2. **Override with justification**: Any override must be documented and justified
3. **Reversible changes**: All overrides must be reversible without breaking the project
4. **Security first**: Security-related configurations cannot be overridden without approval
5. **Transparency**: All overrides must be tracked and visible to maintainers

## Classification of Configuration

### 🔒 Mandatory (Cannot Override)

The following configurations are **mandatory** and cannot be overridden without explicit approval from `@lightspeedwp/maintainers`:

- **Security policies** (`SECURITY.md`, `.github/workflows/security-*.yml`)
- **Code of conduct** (`CODE_OF_CONDUCT.md`)
- **Core governance** (`GOVERNANCE.md`)
- **Canonical labels** (`.github/automation/labels.yml`)
- **Review order enforcement** (`.github/workflows/reviewer.yml`)
- **Release gating** (`.github/workflows/release.yml` command-gating)

**Rationale**: These configurations ensure organisation-wide security, compliance, and consistency.

### ⚠️ Restricted (Override with Approval)

The following configurations can be overridden with approval from a team lead or maintainer:

- **Linting rules** (`.markdownlint.json`, `.yamllint`, `spectral.config.js`)
- **Test coverage thresholds** (`jest.config.js`, coverage requirements)
- **CI/CD workflows** (`.github/workflows/*.yml` – but not security workflows)
- **Issue templates** (`.github/ISSUE_TEMPLATE/`)
- **PR templates** (`.github/PULL_REQUEST_TEMPLATE/`)
- **Husky hooks** (`.husky/`)

**Process**:
1. Create an issue in your repository using the `17-release.md` or `19-documentation.md` template
2. Document the rationale for the override
3. Tag `@lightspeedwp/maintainers` or your team lead for review
4. Upon approval, implement the override and document it in your repository's `OVERRIDES.md`

### ✅ Optional (Free to Override)

The following configurations are **optional** and can be customised without approval:

- **README structure** (as long as mandatory sections are present)
- **Additional badges** (in addition to org-wide badges)
- **Additional documentation** (e.g., architecture diagrams, guides)
- **Additional automation** (e.g., repo-specific bots, integrations)
- **AI agent prompts** (`.github/prompts/`, `.github/agents/`)
- **Chatmodes** (`.github/chatmodes/`)
- **Saved replies** (`.github/SAVED_REPLIES/`)

**Best Practice**: Even for optional overrides, document your changes in `OVERRIDES.md` for future reference.

## How to Override

### 1. Local Configuration Files

To override a configuration file, create a **local version** in your repository:

```bash
# Example: Override markdownlint rules
cp path/to/lightspeedwp/.github/.markdownlint.json .markdownlint.json
# Edit .markdownlint.json as needed
```

**Important**: Local files take precedence over org-wide defaults. Ensure your local file is complete and functional.

### 2. Workflow Overrides

To override a GitHub Actions workflow, create a **local workflow** with the same name in `.github/workflows/`:

```yaml
# .github/workflows/linting.yml (local override)
name: Linting & Testing Suite (Custom)

on:
  pull_request:
    branches: [main]  # Override: only main branch

# ... rest of custom workflow
```

**Important**: Local workflows completely replace org-wide workflows. Ensure you maintain critical checks.

### 3. Template Overrides

To override issue or PR templates, create local templates in `.github/ISSUE_TEMPLATE/` or `.github/PULL_REQUEST_TEMPLATE/`:

```markdown
<!-- .github/ISSUE_TEMPLATE/01-task.md (local override) -->
---
name: Task (Custom)
about: Custom task template for this repository
---

# Custom Task Template
<!-- Your custom template here -->
```

### 4. Label Overrides

**🔒 Restricted**: Label overrides require approval.

To add **additional labels** (not override existing ones), create a local `.github/labels.yml`:

```yaml
# .github/labels.yml (local additions)
# These labels are added to the canonical set

- name: repo:custom-label
  color: FF5733
  description: Custom label for this repository
```

To **override canonical labels** (not recommended), you must disable the label sync workflow and document the rationale.

## Documenting Overrides

All overrides must be documented in a repository-level `OVERRIDES.md` file:

```markdown
# Configuration Overrides

This repository overrides the following organisation-wide configurations:

## Linting Rules (Approved)

**File**: `.markdownlint.json`
**Rationale**: This project uses extended Markdown for API documentation
**Approval**: @team-lead (Issue #123)
**Date**: 2025-11-12

## Custom Workflow (Approved)

**File**: `.github/workflows/deploy.yml`
**Rationale**: Custom deployment pipeline for this project
**Approval**: @maintainer (Issue #456)
**Date**: 2025-11-12
```

## Monitoring and Compliance

The `lightspeedwp/.github` repository provides tools to monitor compliance:

### Automated Compliance Checks

The **Compliance Audit** workflow runs weekly to check for:
- Missing mandatory files
- Overridden security configurations
- Undocumented overrides

**Action**: If your repository is flagged for compliance issues, create an issue and resolve the flagged items or document the override.

### Manual Audits

Maintainers conduct periodic manual audits of downstream repositories to ensure:
- Overrides are justified and documented
- Security policies are not bypassed
- Best practices are followed

## Requesting a Policy Change

If you believe a configuration should be reclassified (e.g., from Mandatory to Restricted), you can propose a change:

1. Open an issue in `lightspeedwp/.github` using the `19-documentation.md` template
2. Provide rationale and impact analysis
3. Tag `@lightspeedwp/maintainers` for review
4. If approved, the policy will be updated and communicated to all downstream repositories

## Examples

### Example 1: Override Linting Rules (Restricted)

**Scenario**: A project uses specialised Markdown syntax for technical documentation that conflicts with org-wide linting rules.

**Steps**:
1. Create an issue in the project repository documenting the need
2. Tag team lead for approval
3. Upon approval, create a local `.markdownlint.json` with custom rules
4. Document the override in `OVERRIDES.md`

### Example 2: Add Custom Labels (Optional)

**Scenario**: A project needs repository-specific labels for custom workflows.

**Steps**:
1. Create `.github/labels.yml` with additional labels (do not override canonical labels)
2. Document the custom labels in `OVERRIDES.md` (optional but recommended)
3. Run the label sync workflow to apply the labels

### Example 3: Custom CI/CD Workflow (Restricted)

**Scenario**: A project needs a custom deployment workflow.

**Steps**:
1. Create an issue documenting the custom workflow need
2. Tag maintainer for approval
3. Create `.github/workflows/deploy.yml` with custom logic
4. Document the workflow in `OVERRIDES.md`
5. Ensure the workflow does not bypass security checks

## Support and Questions

If you have questions about this policy or need help with overrides:

- **Internal**: Post in [GitHub Discussions](https://github.com/orgs/lightspeedwp/discussions)
- **Urgent**: Tag `@lightspeedwp/maintainers` in an issue
- **Documentation**: Refer to [GOVERNANCE.md](../GOVERNANCE.md) and [CONTRIBUTING.md](../CONTRIBUTING.md)

## Changelog

- **v0.2.0** (2025-11-12): Initial override policy for v0.2.0 release
- Added mandatory, restricted, and optional classifications
- Defined override procedures and documentation requirements

---

*This policy is maintained by `@lightspeedwp/maintainers` and is subject to change. Check the latest version in `lightspeedwp/.github/docs/override-policy.md`.*
