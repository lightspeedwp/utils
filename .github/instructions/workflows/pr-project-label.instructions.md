---
file_type: "instructions"
title: "Workflow: PR Project Board Labeler"
description: "Apply project-specific labels to PRs using configuration."
version: "v1.0"
last_updated: "2025-10-22"
owners: [ "LightSpeed Engineering" ]
references:
  - path: ./workflows.instructions.md
    description: Referenced file
  - path: ../agents/labeling.agent.js
    description: Referenced file
applyTo: .github/workflows/pr-project-label.yml, labeling agent
---

# Mission

Automatically apply project-relevant labels to PRs using project-specific configuration.

# Strategy

- Use `actions/labeler` with project config.
- Merge config into `labeling.agent.js` for standardization.

# Agent Alignment

- Agent: `labeling.agent.js`

---
