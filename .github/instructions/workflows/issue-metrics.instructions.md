---
file_type: "instructions"
title: "Workflow: Issue Metrics Reporting"
description: "Collect and report issue metrics monthly for repositories and projects."
version: "v1.0"
last_updated: "2025-10-22"
owners: [ "LightSpeed Engineering" ]
references:
  - path: ./workflows.instructions.md
    description: Referenced file
  - path: https://github.com/github/issue-metrics
    description: Referenced file
applyTo: .github/workflows/issue_metrics.yml
---

# Mission

Automate monthly reporting of issue statistics and trends.

# Strategy

- Scheduled or manual run.
- Collect stats (labels, aging, assignments, response times).
- Generate and post markdown report.

# Agent Alignment

- Future: integrate with metrics/reporting agent.

---
