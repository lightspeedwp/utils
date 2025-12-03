---
title: Tour Operator Adoption Guide
version: v0.2.0
last_updated: 2025-11-12
author: LightSpeed
description: Guide for Tour Operator (first downstream adopter) to adopt .github v0.2.0 defaults
tags: [adoption, downstream, tour-operator, pilot, guide]
type: guide
status: pilot
---

# Tour Operator Adoption Guide

## Overview

This guide helps the **Tour Operator** repository adopt the `lightspeedwp/.github` v0.2.0 defaults as the **first downstream adopter** (pilot).

**Goals**:
- ✅ Adopt org-wide defaults with minimal friction
- 📊 Establish baseline metrics before and after adoption
- 🔄 Provide a reversible, low-risk adoption path
- 📝 Document learnings for future adopters

## Pre-Adoption Checklist

Before starting, ensure:

- [ ] Tour Operator repository is on `develop` branch
- [ ] All current PRs are merged or marked as draft
- [ ] Baseline metrics are captured (see [Baseline Metrics](#baseline-metrics))
- [ ] Team is aware of the adoption timeline
- [ ] You have admin access to the repository
- [ ] You have reviewed the [Override Policy](../override-policy.md)

## Adoption Strategy

The adoption follows a **phased approach** to minimise risk:

### Phase 1: Observation (Week 1)

**Goal**: Enable workflows in **dry-run mode** to observe behaviour without making changes.

**Tasks**:
1. Enable `branding.yml` in dry-run mode
2. Enable `readme-regen.yml` in dry-run mode
3. Enable `linting.yml` (read-only, no auto-fixes)
4. Review workflow outputs and identify issues

**No changes to repository code or configuration yet.**

### Phase 2: Non-Breaking Adoption (Week 2)

**Goal**: Adopt defaults that don't break existing workflows.

**Tasks**:
1. Adopt canonical labels (`.github/automation/labels.yml`)
2. Enable `labeling.yml` workflow
3. Enable `reviewer.yml` workflow (CodeRabbit → Copilot order)
4. Enable `changelog.yml` workflow
5. Adopt issue templates (25 types)

**Expected Impact**: Improved consistency, no breaking changes.

### Phase 3: Breaking Adoption (Week 3)

**Goal**: Adopt defaults that may require code changes.

**Tasks**:
1. Adopt linting rules (`.markdownlint.json`, `.yamllint`, `spectral.config.js`)
2. Fix linting errors in codebase
3. Enable Husky hooks (`.husky/pre-commit`, `.husky/pre-push`)
4. Enable `lint-staged` in `package.json`
5. Run `linting.yml` workflow with auto-fix enabled

**Expected Impact**: Code quality improvements, possible CI failures until issues are fixed.

### Phase 4: Full Adoption (Week 4)

**Goal**: Adopt all remaining defaults and enable full automation.

**Tasks**:
1. Enable `release.yml` workflow (command-gated)
2. Enable `branding.yml` workflow (write mode)
3. Enable `readme-regen.yml` workflow (write mode)
4. Enable `project-meta-sync.yml` workflow
5. Run compliance audit to verify adoption

**Expected Impact**: Full org-wide consistency, automated release process.

## Baseline Metrics

Before adoption, capture baseline metrics to measure impact:

### Code Quality Metrics

```bash
# Linting errors
npx markdownlint '**/*.md' --ignore node_modules 2>&1 | wc -l
yamllint . 2>&1 | wc -l
npx eslint . --ext .js,.json,.jsx 2>&1 | wc -l

# Test coverage
npm test -- --coverage | grep "All files"
```

**Record**:
- Markdown linting errors: ___
- YAML linting errors: ___
- JavaScript linting errors: ___
- Test coverage: ___%

### Workflow Metrics

```bash
# CI/CD run times
gh run list --limit 10 --json name,conclusion,startedAt,updatedAt

# PR metrics
gh pr list --state all --json number,createdAt,mergedAt,labels
```

**Record**:
- Average CI run time: ___ minutes
- Average PR merge time: ___ days
- Number of failed CI runs (last 30 days): ___

### Label Metrics

```bash
# Current labels
gh label list --json name,description,color --limit 100
```

**Record**:
- Total labels: ___
- Labels matching canonical set: ___
- Custom labels to migrate: ___

### Issue/PR Metrics

```bash
# Issue/PR counts
gh issue list --state all --json number,state,labels | jq 'length'
gh pr list --state all --json number,state,labels | jq 'length'
```

**Record**:
- Total issues: ___
- Total PRs: ___
- Issues without labels: ___
- PRs without labels: ___

## Adoption Steps

### Step 1: Fork and Branch

Create a feature branch for adoption:

```bash
cd tour-operator
git checkout develop
git pull origin develop
git checkout -b feature/adopt-github-v0.2.0
```

### Step 2: Add Workflows (Phase 1 - Dry Run)

Copy workflows from `.github` to enable dry-run observation:

```bash
# Copy workflows (dry-run mode)
cp /path/to/.github/.github/workflows/branding.yml .github/workflows/branding.yml
cp /path/to/.github/.github/workflows/readme-regen.yml .github/workflows/readme-regen.yml
cp /path/to/.github/.github/workflows/linting.yml .github/workflows/linting.yml

# Edit workflows to enable dry-run by default
# Set default: true for dry_run inputs
```

**Commit**:
```bash
git add .github/workflows/
git commit -m "feat: add .github v0.2.0 workflows in dry-run mode [phase-1]"
git push origin feature/adopt-github-v0.2.0
```

**Monitor**: Create a PR and review workflow outputs. No changes should be made to the repository.

### Step 3: Adopt Labels (Phase 2)

Adopt canonical labels:

```bash
# Copy canonical labels
cp /path/to/.github/.github/automation/labels.yml .github/labels.yml

# Enable label sync workflow
cp /path/to/.github/.github/workflows/labeling.yml .github/workflows/labeling.yml
```

**Commit**:
```bash
git add .github/labels.yml .github/workflows/labeling.yml
git commit -m "feat: adopt canonical labels [phase-2]"
git push origin feature/adopt-github-v0.2.0
```

**Run label sync**:
```bash
gh workflow run labeling.yml
```

**Verify**: Check that canonical labels are applied.

### Step 4: Adopt Issue Templates (Phase 2)

Copy issue templates:

```bash
# Backup existing templates
cp -r .github/ISSUE_TEMPLATE .github/ISSUE_TEMPLATE.backup

# Copy new templates
rm -rf .github/ISSUE_TEMPLATE
cp -r /path/to/.github/.github/ISSUE_TEMPLATE .github/ISSUE_TEMPLATE
```

**Commit**:
```bash
git add .github/ISSUE_TEMPLATE
git commit -m "feat: adopt 25 issue templates [phase-2]"
git push origin feature/adopt-github-v0.2.0
```

**Verify**: Create a test issue to verify templates work.

### Step 5: Enable Reviewer Order Enforcement (Phase 2)

Copy reviewer workflow:

```bash
cp /path/to/.github/.github/workflows/reviewer.yml .github/workflows/reviewer.yml
```

**Commit**:
```bash
git add .github/workflows/reviewer.yml
git commit -m "feat: enforce CodeRabbit → Copilot review order [phase-2]"
git push origin feature/adopt-github-v0.2.0
```

**Verify**: Create a test PR and verify the workflow runs.

### Step 6: Adopt Linting Rules (Phase 3)

Copy linting configs:

```bash
# Copy linting configs
cp /path/to/.github/.markdownlint.json .markdownlint.json
cp /path/to/.github/.yamllint .yamllint
cp /path/to/.github/spectral.config.js spectral.config.js

# Run linters to identify issues
npx markdownlint '**/*.md' --fix
yamllint . --strict
npx eslint . --ext .js,.json --fix
```

**Fix linting errors** in the codebase.

**Commit**:
```bash
git add .markdownlint.json .yamllint spectral.config.js
git add <fixed-files>
git commit -m "feat: adopt linting rules and fix errors [phase-3]"
git push origin feature/adopt-github-v0.2.0
```

### Step 7: Enable Husky Hooks (Phase 3)

Set up Husky:

```bash
# Install Husky
npm install --save-dev husky lint-staged

# Initialize Husky
npx husky init

# Copy pre-commit and pre-push hooks
cp /path/to/.github/.husky/pre-commit .husky/pre-commit
cp /path/to/.github/.husky/pre-push .husky/pre-push

# Add lint-staged config to package.json
# (See Husky setup section below)
```

**Commit**:
```bash
git add .husky/ package.json
git commit -m "feat: enable Husky hooks and lint-staged [phase-3]"
git push origin feature/adopt-github-v0.2.0
```

### Step 8: Enable Full Automation (Phase 4)

Enable all workflows in write mode:

```bash
# Edit branding.yml and readme-regen.yml
# Set default: false for dry_run inputs

# Copy release workflow
cp /path/to/.github/.github/workflows/release.yml .github/workflows/release.yml
```

**Commit**:
```bash
git add .github/workflows/
git commit -m "feat: enable full automation [phase-4]"
git push origin feature/adopt-github-v0.2.0
```

### Step 9: Merge and Deploy

1. Create a PR from `feature/adopt-github-v0.2.0` to `develop`
2. Review all changes
3. Get approval from team lead
4. Merge the PR
5. Monitor workflows on `develop`

### Step 10: Post-Adoption Metrics

After adoption, capture post-adoption metrics (same as baseline):

**Record**:
- Markdown linting errors: ___
- YAML linting errors: ___
- JavaScript linting errors: ___
- Test coverage: ___%
- Average CI run time: ___ minutes
- Average PR merge time: ___ days

**Compare** with baseline metrics to measure impact.

## Opt-Out Points

At any point, you can opt out of specific defaults:

1. **Linting rules**: See [Override Policy](../override-policy.md) for how to override linting rules
2. **Workflows**: Disable specific workflows by deleting the `.github/workflows/<workflow>.yml` file
3. **Labels**: Add custom labels in `.github/labels.yml` (do not override canonical labels)
4. **Issue templates**: Customise templates in `.github/ISSUE_TEMPLATE/`

**Document all opt-outs** in `OVERRIDES.md`.

## Telemetry Checklist

To monitor adoption, enable telemetry (optional):

- [ ] Enable workflow telemetry (logs, run times, success/failure rates)
- [ ] Track label usage (how often each label is used)
- [ ] Track issue/PR metrics (time to merge, number of reviews)
- [ ] Monitor code quality metrics (linting errors, test coverage)

**Report findings** to `@lightspeedwp/maintainers` for future improvements.

## Rollback Plan

If adoption causes issues, you can rollback:

### Full Rollback

```bash
# Revert the adoption PR
git revert <merge-commit-sha>
git push origin develop
```

### Partial Rollback

```bash
# Disable specific workflows
git rm .github/workflows/<workflow>.yml
git commit -m "rollback: disable <workflow> workflow"
git push origin develop
```

### Restore Backups

```bash
# Restore issue templates
rm -rf .github/ISSUE_TEMPLATE
cp -r .github/ISSUE_TEMPLATE.backup .github/ISSUE_TEMPLATE
git add .github/ISSUE_TEMPLATE
git commit -m "rollback: restore original issue templates"
git push origin develop
```

## Support

If you encounter issues during adoption:

- **Slack**: Post in `#tour-operator-adoption`
- **Discussions**: [GitHub Discussions](https://github.com/orgs/lightspeedwp/discussions)
- **Issues**: Create an issue in `lightspeedwp/.github` with the `pilot:tour-operator` label
- **Urgent**: Tag `@lightspeedwp/maintainers`

## Lessons Learned

After completing adoption, document lessons learned:

- What went well?
- What was challenging?
- What documentation was missing or unclear?
- What should be changed for future adopters?

**Submit feedback** via a Discussion or Issue in `lightspeedwp/.github`.

## Next Steps

After successful adoption:

1. Share learnings with the team
2. Update this guide based on your experience
3. Help onboard the next downstream adopter
4. Contribute improvements back to `lightspeedwp/.github`

## Changelog

- **v0.2.0** (2025-11-12): Initial adoption guide for Tour Operator pilot

---

*This guide is maintained by `@lightspeedwp/maintainers`. For questions, post in [GitHub Discussions](https://github.com/orgs/lightspeedwp/discussions).*
