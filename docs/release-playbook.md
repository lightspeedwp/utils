---
title: Release Playbook
version: v0.2.0
last_updated: 2025-11-12
author: LightSpeed
description: Step-by-step playbook for creating releases using the command-gated release workflow
tags: [release, deployment, workflow, playbook]
type: guide
status: active
---

# Release Playbook

## Overview

This playbook provides step-by-step instructions for creating releases in LightSpeed repositories using the **command-gated release workflow** (`.github/workflows/release.yml`).

**Key Features**:
- 🚀 **Command-gated**: Releases never happen accidentally
- 🔄 **Rollback support**: Ability to rollback to previous versions
- 📝 **Automated changelog**: Generated from PRs and commits
- 🧪 **Dry run**: Preview releases before creating them
- 🔒 **Least-privileged**: Minimal permissions for security

## Prerequisites

Before creating a release, ensure:

- [ ] All planned features/fixes are merged to `develop`
- [ ] CI/CD checks are passing on `develop`
- [ ] Documentation is up to date
- [ ] CHANGELOG.md is reviewed (if it exists)
- [ ] You have write access to the repository
- [ ] You are familiar with [Semantic Versioning](https://semver.org/)

## Semantic Versioning

LightSpeed follows [Semantic Versioning 2.0.0](https://semver.org/):

- **MAJOR** (v1.0.0 → v2.0.0): Breaking changes, incompatible API changes
- **MINOR** (v1.0.0 → v1.1.0): New features, backwards-compatible
- **PATCH** (v1.0.0 → v1.0.1): Bug fixes, backwards-compatible

**Pre-release versions**:
- `v1.0.0-alpha.1`: Alpha releases for testing
- `v1.0.0-beta.1`: Beta releases for wider testing
- `v1.0.0-rc.1`: Release candidates

## Release Process

### Step 1: Determine the Version

Decide on the next version number based on changes since the last release:

```bash
# Check the latest release
gh release list --limit 1

# Or check git tags
git tag --sort=-v:refname | head -1

# Review changes since last release
git log v0.1.0..HEAD --oneline
```

**Decision Matrix**:
- Breaking changes? → Increment MAJOR
- New features? → Increment MINOR
- Bug fixes only? → Increment PATCH

**Example**: If the last release was `v0.1.5` and you added new features, the next version is `v0.2.0`.

### Step 2: Run a Dry Run

**Always run a dry run first** to preview the release:

1. Go to **Actions** → **Release Automation (Command-Gated)**
2. Click **Run workflow**
3. Fill in the inputs:
   - **version**: `v0.2.0` (your target version)
   - **notes_from**: `develop` (branch to generate notes from)
   - **dry_run**: `true` ✅
   - **rollback_to**: (leave empty)
4. Click **Run workflow**

**Review the dry run output**:
- Check the **Dry Run Summary** job for validation results
- Review the **changelog-artifacts** for the generated changelog
- Verify the version number and release notes

**If the dry run looks good**, proceed to Step 3. Otherwise, fix any issues and re-run the dry run.

### Step 3: Create the Release

Once the dry run passes, create the actual release:

1. Go to **Actions** → **Release Automation (Command-Gated)**
2. Click **Run workflow**
3. Fill in the inputs:
   - **version**: `v0.2.0` (same as dry run)
   - **notes_from**: `develop`
   - **dry_run**: `false` ❌
   - **rollback_to**: (leave empty)
4. Click **Run workflow**

**The workflow will**:
1. Validate the version format and inputs
2. Generate a changelog from PRs and commits
3. Update `VERSION` and `package.json` files
4. Commit the changes to `main`
5. Create and push a git tag
6. Create a GitHub Release with release notes

**Monitor the workflow**:
- Watch for any failures in the **release** job
- If the workflow fails, review the logs and fix issues
- Re-run the workflow if needed

### Step 4: Verify the Release

After the release workflow completes:

1. **Check the GitHub Release**:
   - Go to **Releases** in your repository
   - Verify the version, tag, and release notes
   - Check that the release is not marked as **draft** or **prerelease** (unless intentional)

2. **Check the git tag**:
   ```bash
   git fetch --tags
   git tag --list
   # Should include your new version
   ```

3. **Verify version files**:
   ```bash
   git checkout main
   git pull origin main
   cat VERSION
   # Should show the new version (without 'v' prefix)
   ```

4. **Test the release** (if applicable):
   - Download release assets
   - Run automated tests
   - Verify functionality

### Step 5: Post-Release Tasks

After the release is live:

- [ ] Announce the release in Slack/Discord (if applicable)
- [ ] Update documentation sites or README badges
- [ ] Notify downstream repositories if this is an org-wide `.github` release
- [ ] Monitor for issues or bug reports
- [ ] Create a new milestone for the next release (if applicable)

## Rollback Procedure

If a release has critical issues, you can rollback to a previous version:

### Step 1: Identify the Rollback Target

```bash
# List recent releases
gh release list --limit 10

# Or check tags
git tag --sort=-v:refname | head -10
```

**Example**: Rollback from `v0.2.0` to `v0.1.5`

### Step 2: Create a Rollback Release

1. Go to **Actions** → **Release Automation (Command-Gated)**
2. Click **Run workflow**
3. Fill in the inputs:
   - **version**: `v0.2.1` (new version for the rollback)
   - **notes_from**: `develop` (or the rollback target branch)
   - **dry_run**: `true` ✅ (always dry run first)
   - **rollback_to**: `v0.1.5` (the version to rollback to)
4. Click **Run workflow**

**Review the dry run**:
- Verify that the rollback target is correct
- Check the release notes mention the rollback

### Step 3: Execute the Rollback

If the dry run passes:

1. Re-run the workflow with **dry_run**: `false` ❌
2. Monitor the workflow
3. Verify the new release (`v0.2.1`) points to the rollback target (`v0.1.5`)

### Step 4: Post-Rollback Communication

- Announce the rollback to all stakeholders
- Document the reason for the rollback
- Create issues for the problems that caused the rollback
- Plan a fix and a new release

## Troubleshooting

### "Tag already exists"

**Problem**: You tried to create a release with a version that already exists.

**Solution**:
- Use a different version number (e.g., increment the patch version)
- Or delete the existing tag (not recommended):
  ```bash
  git tag -d v0.2.0
  git push origin :refs/tags/v0.2.0
  ```

### "Rollback target not found"

**Problem**: The `rollback_to` target doesn't exist.

**Solution**:
- Verify the tag exists: `git tag --list`
- Use the correct tag name (e.g., `v0.1.5`, not `0.1.5`)

### "Changelog generation failed"

**Problem**: The changelog generation step failed.

**Solution**:
- Check that the `notes_from` branch exists
- Verify there are commits since the last release
- Review the workflow logs for specific errors

### "Permission denied"

**Problem**: The workflow doesn't have permission to push or create releases.

**Solution**:
- Verify the workflow has `contents: write` permission
- Check your repository settings → Actions → General → Workflow permissions
- Ensure the `GITHUB_TOKEN` has the necessary scopes

## Advanced Usage

### Pre-release Versions

To create a pre-release (e.g., beta, alpha):

1. Use a version like `v0.2.0-beta.1`
2. The workflow automatically marks it as a **prerelease**

### Custom Release Notes

To customise release notes:

1. Run the dry run to generate the default notes
2. Download the `changelog-artifacts`
3. Edit `release-notes.md` locally
4. Manually create the release via GitHub UI with your custom notes

### Automated Releases (Not Recommended)

While the workflow supports `workflow_call` for automation, **manual approval is recommended** for all releases to prevent accidental deployments.

If you need automated releases:
1. Create a wrapper workflow that calls the release workflow
2. Add approval gates (e.g., environment protection rules)
3. Ensure proper testing before triggering

## Permissions Model

The release workflow uses **least-privileged permissions**:

- **contents: write** - Required to push commits and tags
- **pull-requests: read** - To read PR information for changelog
- **issues: read** - To read issue information for changelog

**The workflow cannot**:
- Modify workflow files (protected)
- Access secrets (except `GITHUB_TOKEN`)
- Trigger other workflows (to prevent circular dependencies)

## Changelog Format

The workflow generates changelogs in [Keep a Changelog](https://keepachangelog.com/) format:

```markdown
# Changelog

## [0.2.0] - 2025-11-12

### Added
- New feature X
- New feature Y

### Changed
- Updated Z

### Fixed
- Bug fix A
- Bug fix B

### Security
- Security patch C
```

**Sections**:
- **Added**: New features
- **Changed**: Changes to existing functionality
- **Fixed**: Bug fixes
- **Security**: Security updates
- **Deprecated**: Features marked for removal
- **Removed**: Removed features

## Best Practices

1. **Always dry run first**: Never skip the dry run step
2. **Test before release**: Ensure `develop` is stable before releasing
3. **Document breaking changes**: Clearly mark breaking changes in release notes
4. **Version consistently**: Follow semantic versioning strictly
5. **Communicate releases**: Announce releases to relevant stakeholders
6. **Monitor post-release**: Watch for issues after releasing
7. **Backup before rollback**: Ensure you can recover if rollback fails

## Support

If you encounter issues with the release workflow:

- **Documentation**: Review `.github/workflows/release.yml` and comments
- **Discussions**: Post in [GitHub Discussions](https://github.com/orgs/lightspeedwp/discussions)
- **Issues**: Create an issue in `lightspeedwp/.github` if you find a bug
- **Urgent**: Tag `@lightspeedwp/maintainers` for immediate help

## Changelog

- **v0.2.0** (2025-11-12): Initial release playbook for command-gated workflow
- Added dry run, rollback, and troubleshooting sections

---

*This playbook is maintained by `@lightspeedwp/maintainers`. For the latest version, see `lightspeedwp/.github/docs/release-playbook.md`.*
