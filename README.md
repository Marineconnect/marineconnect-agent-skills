<p align="center">
  <img src="plugins/marineconnect-ops/assets/logo.svg" alt="MarineConnect" width="280">
</p>

# MarineConnect Agent Skills

An installable source marketplace for the **MarineConnect Ops** plugin. It packages 19 read-safe operational skills for Claude, Codex, and ChatGPT Work mode together with the OAuth-backed MarineConnect MCP endpoint.

## What is included

- Support triage, technical device diagnostics, router actions, ICT networking, fleet/VMS/IoT, Radius, and Smartbox workflows.
- Starlink, subscription, monthly lifecycle, provider marketplace, and resolver workflows.
- Pricing, quotes, invoices, payments, finance audit, analytics, administration audit, and MCP quality checks.
- A production MCP connection at `https://api.marineconnect.sg/api/v2/mcp`; access still requires MarineConnect OAuth and server-side role authorization.

The skills guide an agent through evidence-backed, read-safe workflows. Installing this repository does not grant access to MarineConnect systems or expand an account's permissions.

## Requirements

- Claude Code, the Claude desktop app or claude.ai, or a current Codex desktop or CLI installation with plugin support.
- A MarineConnect SuperAdmin, Finance, or Technical account. Each role gets only the tools for its own work; other roles cannot connect to the MCP server.

## Install in Claude Code

```text
/plugin marketplace add Marineconnect/marineconnect-agent-skills
/plugin install marineconnect-ops@marineconnect
/reload-plugins
```

Or in one step on Claude Code 2.1.275 or later:

```text
/plugin install marineconnect-ops --marketplace Marineconnect/marineconnect-agent-skills
```

Then run `/mcp`, choose the `marineconnect` server, and choose **Authenticate**. See [Sign in](#sign-in).

To get a newer version later, run `claude plugin marketplace update marineconnect` and then `claude plugin update marineconnect-ops@marineconnect` in a terminal.

## Install in the Claude app

In the Claude desktop app or on claude.ai, open **Customize → Plugins**, choose **Add → Add marketplace**, and enter `Marineconnect/marineconnect-agent-skills`. Install **MarineConnect Ops** and connect the MarineConnect server when asked. On Team and Enterprise plans an owner decides whether members may add marketplaces.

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

## Sign in

Every client opens the same page, `https://portal.marineconnect.sg/oauth/authorize`. Sign in with your MarineConnect account, confirm the two-factor code, then choose **Authorize**.

## Example prompts

Skills start on their own when a request matches. To name one yourself:

- Claude: `/marineconnect-ops:marineconnect-support-triage investigate this customer incident safely`
- Claude: `/marineconnect-ops:marineconnect-subscription-ops verify the subscription and billing evidence for this KIT`
- Codex and ChatGPT: `Use $marineconnect-support-triage to investigate this customer incident safely.`
- Codex and ChatGPT: `Use $marineconnect-qc-reporting to run a read-safe MCP quality check.`

## Repository layout

```text
.claude-plugin/marketplace.json        Marketplace catalog for Claude
.agents/plugins/marketplace.json       Marketplace catalog for Codex and ChatGPT
plugins/marineconnect-ops/
  .claude-plugin/plugin.json           Plugin metadata for Claude
  .codex-plugin/plugin.json            Plugin metadata and visual identity for Codex and ChatGPT
  .mcp.json                            OAuth-backed MCP endpoint
  assets/                              Logo and app icons
  skills/                              19 MarineConnect agent skills, shared by every client
scripts/validate.mjs                   Dependency-free repository checks
```

## Validate locally

```bash
npm run validate
claude plugin validate . --strict                          # optional, needs Claude Code
claude plugin validate plugins/marineconnect-ops --strict
```

The validator checks the Claude and Codex plugin and marketplace metadata, that both carry the same version, the expected skill inventory, OpenAI agent metadata, branded assets, MCP endpoint, and common secret/private-key patterns. GitHub Actions runs the same validation on pushes and pull requests.

## Security

Do not put secrets, customer data, production exports, or private backend code in this repository. See [SECURITY.md](SECURITY.md) for private reporting and trust-boundary details.

## License

Copyright © MarineConnect. This repository is currently **UNLICENSED**: public visibility does not grant permission to copy, modify, or redistribute its contents. MarineConnect can add an OSI-approved license later if it decides to open-source the project.
