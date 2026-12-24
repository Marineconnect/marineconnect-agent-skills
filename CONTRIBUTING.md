# Contributing

Contributions should keep the plugin safe to publish and simple to audit.

- Never add credentials, customer data, production exports, private backend source code, or internal-only URLs.
- Keep each `SKILL.md` concise and focused on one operational domain.
- Keep `agents/openai.yaml` aligned with its skill and reference the skill with `$skill-name` in `default_prompt`.
- Preserve read-safe behavior. Any new write capability requires an explicit security review and server-side authorization.
- Run `npm run validate` before opening a pull request.
- Update the version for user-visible releases, with the same number in `.claude-plugin/plugin.json`, `.codex-plugin/plugin.json`, and `package.json`. Claude users stay on the old copy until it changes.

Public visibility does not change the repository license. A formal open-source license must be selected by MarineConnect before accepting reusable third-party contributions.
