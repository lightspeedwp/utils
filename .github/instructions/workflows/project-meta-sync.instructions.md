---
file_type: "instructions"
title: "Workflow: Project Meta Sync"
description: "Sync GitHub Project board fields with issue/PR metadata and labels."
version: "v1.0"
last_updated: "2025-10-22"
owners: [ "LightSpeed Engineering" ]
references:
  - path: ./workflows.instructions.md
    description: Referenced file
  - path: ../agents/planner.agent.js
    description: Referenced file
applyTo: .github/workflows/project-meta-sync.yml, planner agent
---

# Mission

Sync GitHub Project board meta fields (Status, Priority, Type) from issue/PR labels and branch names.

# Strategy

- On issue/PR events, update Project items and meta fields.
- Use GitHub App token and project APIs.
- Allow custom label-to-field mappings.

# Agent Alignment

- Agents: planner, labeling/status agents

---
