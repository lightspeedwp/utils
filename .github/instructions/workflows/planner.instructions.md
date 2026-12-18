---
file_type: "instructions"
title: "Workflow: Planner"
description: "Standardize PR readiness with checklists and exit criteria automation."
version: "v1.0"
last_updated: "2025-10-22"
owners: [ "LightSpeed Engineering" ]
references:
  - path: ./workflows.instructions.md
    description: Referenced file
  - path: ../agents/planner.agent.js
    description: Referenced file
applyTo: .github/workflows/planner.yml, planner agent
---

# Mission

Post and manage PR checklists, exit criteria, and merge readiness automation.

# Strategy

- On PR open/update, post checklists as comments.
- Checklist covers tests, docs, changelog, and review steps.
- Update checklist on PR changes.
- Allow per-repo/project config.

# Agent Alignment

- Agent: `planner.agent.js`
- Future: block merges if checklist not satisfied.

---
