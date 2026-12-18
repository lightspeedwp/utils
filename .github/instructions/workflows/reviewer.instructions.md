---
file_type: "instructions"
title: "Workflow: Reviewer"
description: "Automate PR review summaries, CI status, and reviewer guidance."
version: "v1.0"
last_updated: "2025-10-22"
owners: [ "LightSpeed Engineering" ]
references:
  - path: ./workflows.instructions.md
    description: Referenced file
  - path: ../agents/reviewer.agent.js
    description: Referenced file
applyTo: .github/workflows/reviewer.yml, ai-pr-reviewer.yml, reviewer agent
---

# Mission

Automate PR review summaries, including CI status, changelog verification, and reviewer guidance.

# Strategy

- Trigger on PR open, update, or CI completion.
- Post review summary as a comment.
- Summarize CI, changelog, and reviewer instructions.
- Add AI-powered feedback and config in `reviewer.agent.js`.

# Agent Alignment

- Agent: `reviewer.agent.js`
- Future: rerun reviews, suggest/auto-assign reviewers.

---
