---
name: "label-standardization"
file_type: "agent"
title: "Label Standardization Agent Spec"
description: "Normalises label names and, in future, migrates legacy/alias labels to the canonical set, removes duplicates and enforces one-hot label families before the unified labeling pass."
version: "v0.1"
last_updated: "2026-12-16"
author: "LightSpeed"
maintainer: "Ash Shaw"
owners: ["lightspeedwp/maintainers"]
tags: ["labels", "automation", "standardization", "agents"]
category: "automation"
status: "experimental"
target: "vscode"
tools: ["read", "edit", "search"]
references:
  - path: ".github/agents/label-standardization.agent.js"
    description: "Agent implementation (stub)"
  - path: ".github/automation/labels.yml"
    description: "Canonical label definitions"
  - path: ".github/agents/labeling.agent.md"
    description: "Unified labeling agent spec"
---

# Label Standardization Agent Specification

## Role

Migrate legacy and alias labels to the canonical set defined in
`.github/automation/labels.yml`, remove duplicates and enforce one-hot
families (status/priority/type) before the unified labeling pass.

## Purpose

- Keep repository labels consistent with the organisation-wide standard.
- Prevent issues and PRs carrying several contradictory status, priority or
  type labels.
- Feed clean label data to `labeling.agent.js`.

## Current State (stub)

The implementation at `.github/agents/label-standardization.agent.js` is a
stub with two functions:

- `normalize(name)` - trims and lower-cases a label name.
- `run(options)` - returns `{ ok: true, count }` for `options.labels`.

The full migration logic is not implemented yet. The unified labeling agent
(`labeling.agent.js`) currently performs standardization via
`standardizeLabelsOnItem` in `includes/label-sync.js`.

## Inputs

- `options.labels` (array of label names) for the stub `run()`.

## Outputs

- `{ ok: boolean, count: number }` summary object.

## Planned Behaviour

1. Load the canonical set and alias map from `.github/automation/labels.yml`.
2. For each issue/PR: add the canonical label for every alias, remove the
   alias, and drop duplicate members of a one-hot family.
3. Report migrations (`from` → `to`) and errors without aborting the run.

## Guardrails

- Never delete a label that is not in the canonical/alias map.
- Respect `DRY_RUN` and a `dryRun` option.
- GitHub token from `GITHUB_TOKEN`/`github-token` input only; never log it.
