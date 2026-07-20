# Security policy

Please report vulnerabilities through GitHub private vulnerability reporting. Do not open a public issue containing credentials, personal data, customer identifiers, production evidence, or exploitable details.

This repository contains agent instructions and MCP connection metadata. It must not contain credentials, access tokens, private keys, production exports, customer data, or private backend source code.

OAuth authentication, server-side role authorization, MCP tool policy, and audit logging are the security boundary. These skills are intentionally read-safe: they do not authorize bypassing access controls, opening direct production database sessions, or performing unsupported write operations.

If you accidentally disclose a secret, revoke or rotate it first, then report the incident privately.
