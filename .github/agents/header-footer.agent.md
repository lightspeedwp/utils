---
name: "header-footer"
file_type: "agent"
title: "Header & Footer Agent"
description: "Automates insertion, update, and randomisation of headers and footers in documentation files, using schema-driven config."
version: "v1.0"
last_updated: "2025-10-23"
owners: ["LightSpeedWP Engineering"]
tags: ["header", "footer", "automation", "documentation"]
category: "automation"
status: "active"
references:
  - path: "../../schemas/header.schema.json"
    description: "Header schema"
  - path: "../../schemas/footer.schema.json"
    description: "Footer schema"
  - path: "../../scripts/includes/header-content.json"
    description: "Header content"
  - path: "../../scripts/includes/footer-content.json"
    description: "Footer content"
  - path: "../../scripts/includes/headers.js"
    description: "Header helpers"
  - path: "../../scripts/includes/footers.js"
    description: "Footer helpers"
  - path: "./header-footer.instructions.md"
    description: "Header/footer instructions"
  - path: "./header-footer.prompt.md"
    description: "Header/footer prompt"
  - path: "../../HEADER-FOOTER.md"
    description: "Header/footer documentation"
  - path: "./branding.agent.md"
    description: "Branding agent spec"
---

> **Deprecated:** This agent has been superseded by [branding.agent.md](./branding.agent.md). Please use the Branding Agent for unified header, footer, and badge automation.

# Header & Footer Agent Specification (Deprecated)

## Purpose

Automate the insertion, update, and randomisation of headers and footers in documentation files, driven by a YAML/JSON/JS config and schema.

## Triggers

- On README or doc update
- On CI or workflow_dispatch
- On header/footer config change

## Inputs/Outputs

- **Input:** File path, header/footer config, schema
- **Output:** Updated doc with selected/random header/footer

## Actions

- Read config (headers/footers) in JS/JSON/YAML
- Validate configs against [header.schema.json](../../schemas/header.schema.json) and [footer.schema.json](../../schemas/footer.schema.json)
- Select appropriate category/variant (random or by file type)
- Insert/update header/footer blocks in the doc

## Guardrails

- Never overwrite main content
- Validate config before applying
- Always backup before changes

## References

- [header.schema.json](../../schemas/header.schema.json)
- [footer.schema.json](../../schemas/footer.schema.json)
- [header-content.json](../../scripts/includes/header-content.json)
- [footer-content.json](../../scripts/includes/footer-content.json)
- [headers.js](../../scripts/includes/headers.js)
- [footers.js](../../scripts/includes/footers.js)
- [HEADER-FOOTER.md](../../HEADER-FOOTER.md)

---
