---
file_type: "instructions"
title: "Manage READMEs Instructions"
description: "How to use and extend the Manage READMEs Agent for documentation automation."
version: "v1.0"
last_updated: "2025-10-23"
owners: [ "LightSpeedWP Engineering" ]
tags: [ "readme", "automation", "documentation" ]
status: "active"
references:
  - path: ./manage-readmes.agent.md
    description: Referenced file
  - path: ./manage-readmes.prompt.md
    description: Referenced file
  - path: ../../scripts/folder-and-file-readmes.sh
    description: Referenced file
  - path: ../../scripts/find-readmes.sh
    description: Referenced file
  - path: ../../MANAGE-READMES.md
    description: Referenced file
applyTo: .github/agents/**
---

# Manage READMEs Instructions

- The agent finds, generates, merges, and lints README files.
- All changes are backed up and validated.
- Use options for dry-run, profile, and summary reporting.
