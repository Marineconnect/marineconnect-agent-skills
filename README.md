<p align="center">
  <img src="plugins/marineconnect-ops/assets/logo.svg" alt="MarineConnect" width="280">
</p>

# MarineConnect Agent Skills

An installable source marketplace for the **MarineConnect Ops** plugin. It packages 19 read-safe operational skills for Codex and ChatGPT Work mode together with the OAuth-backed MarineConnect MCP endpoint.

## What is included

- Support triage, technical device diagnostics, router actions, ICT networking, fleet/VMS/IoT, Radius, and Smartbox workflows.
- Starlink, subscription, monthly lifecycle, provider marketplace, and resolver workflows.
- Pricing, quotes, invoices, payments, finance audit, analytics, administration audit, and MCP quality checks.
- A production MCP connection at `https://api.marineconnect.sg/api/v2/mcp`; access still requires MarineConnect OAuth and server-side role authorization.

The skills guide an agent through evidence-backed, read-safe workflows. Installing this repository does not grant access to MarineConnect systems or expand an account's permissions.

## Requirements

- A current Codex desktop or CLI installation with plugin support.
- A MarineConnect account authorized for the MCP tools you intend to use.

## Install in Codex

```bash
codex plugin marketplace add Marineconnect/marineconnect-agent-skills --ref main
codex plugin add marineconnect-ops@marineconnect
```

Open a new Codex task after installation so the plugin and its skills are loaded.

To refresh an existing installation:

```bash
codex plugin marketplace upgrade marineconnect
codex plugin add marineconnect-ops@marineconnect
```

## Install in ChatGPT desktop

Add the marketplace using the Codex CLI commands above, restart ChatGPT desktop, then open **Work mode or Codex → Plugins → MarineConnect → MarineConnect Ops** and install it. Complete the MarineConnect OAuth flow when prompted.

A public Git repository is an installable source marketplace; it is not automatically listed in the public ChatGPT Plugins Directory. Directory publication is a separate OpenAI review and submission process.

## Example prompts

- `Use $marineconnect-support-triage to investigate this customer incident safely.`
- `Use $marineconnect-subscription-ops to verify the subscription and billing evidence for this KIT.`
- `Use $marineconnect-qc-reporting to run a read-safe MCP quality check.`

## Repository layout

```text
.agents/plugins/marketplace.json       Source marketplace catalog
plugins/marineconnect-ops/
  .codex-plugin/plugin.json            Plugin metadata and visual identity
  .mcp.json                            OAuth-backed MCP endpoint
  assets/                              Logo and app icons
  skills/                              19 MarineConnect agent skills
scripts/validate.mjs                   Dependency-free repository checks
```

## Validate locally

```bash
npm run validate
```

The validator checks the plugin and marketplace metadata, expected skill inventory, OpenAI agent metadata, branded assets, MCP endpoint, and common secret/private-key patterns. GitHub Actions runs the same validation on pushes and pull requests.

## Security

Do not put secrets, customer data, production exports, or private backend code in this repository. See [SECURITY.md](SECURITY.md) for private reporting and trust-boundary details.

## License

Copyright © MarineConnect. This repository is currently **UNLICENSED**: public visibility does not grant permission to copy, modify, or redistribute its contents. MarineConnect can add an OSI-approved license later if it decides to open-source the project.
