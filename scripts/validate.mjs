import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const pluginRoot = join(repoRoot, "plugins", "marineconnect-ops");
const skillsRoot = join(pluginRoot, "skills");

const expectedSkills = [
  "marineconnect-admin-audit",
  "marineconnect-analytics-reporting",
  "marineconnect-finance-audit",
  "marineconnect-fleet-vms-iot",
  "marineconnect-ict-network",
  "marineconnect-invoice-payment",
  "marineconnect-mcp-safety",
  "marineconnect-monthly-lifecycle",
  "marineconnect-ops-router",
  "marineconnect-pricing-quote",
  "marineconnect-provider-marketplace",
  "marineconnect-qc-reporting",
  "marineconnect-radius-smartbox",
  "marineconnect-resolver-workflows",
  "marineconnect-router-actions",
  "marineconnect-starlink-ops",
  "marineconnect-subscription-ops",
  "marineconnect-support-triage",
  "marineconnect-technical-device-diagnostics"
].sort();

const failures = [];
const fail = (message) => failures.push(message);
const readText = (path) => readFileSync(path, "utf8");
const readJson = (path) => JSON.parse(readText(path));

function requireFile(path, label) {
  if (!existsSync(path) || !statSync(path).isFile()) {
    fail(`${label} is missing: ${relative(repoRoot, path)}`);
    return false;
  }
  return true;
}

function sameItems(actual, expected) {
  return actual.length === expected.length && actual.every((value, index) => value === expected[index]);
}

function parseFrontmatter(content, skillName) {
  const lines = content.split(/\r?\n/);
  if (lines[0] !== "---") {
    fail(`${skillName}: SKILL.md must start with YAML frontmatter`);
    return {};
  }

  const closeIndex = lines.indexOf("---", 1);
  if (closeIndex < 0) {
    fail(`${skillName}: SKILL.md frontmatter is not closed`);
    return {};
  }

  const values = {};
  for (const line of lines.slice(1, closeIndex)) {
    if (!line.trim()) continue;
    const match = line.match(/^([a-z_]+):\s*(.+)$/);
    if (!match) {
      fail(`${skillName}: unsupported frontmatter line: ${line}`);
      continue;
    }
    const [, key, rawValue] = match;
    if (!["name", "description"].includes(key)) {
      fail(`${skillName}: unsupported frontmatter key: ${key}`);
    }
    values[key] = rawValue.replace(/^['"]|['"]$/g, "");
  }
  return values;
}

function walkFiles(root) {
  const output = [];
  for (const entry of readdirSync(root, { withFileTypes: true })) {
    if ([".git", "node_modules"].includes(entry.name)) continue;
    const path = join(root, entry.name);
    if (entry.isDirectory()) output.push(...walkFiles(path));
    if (entry.isFile()) output.push(path);
  }
  return output;
}

const pluginPath = join(pluginRoot, ".codex-plugin", "plugin.json");
const mcpPath = join(pluginRoot, ".mcp.json");
const marketplacePath = join(repoRoot, ".agents", "plugins", "marketplace.json");
const claudePluginPath = join(pluginRoot, ".claude-plugin", "plugin.json");
const claudeMarketplacePath = join(repoRoot, ".claude-plugin", "marketplace.json");

for (const [path, label] of [
  [pluginPath, "Plugin manifest"],
  [mcpPath, "MCP manifest"],
  [marketplacePath, "Marketplace manifest"],
  [claudePluginPath, "Claude plugin manifest"],
  [claudeMarketplacePath, "Claude marketplace manifest"]
]) {
  requireFile(path, label);
}

let plugin = {};
let mcp = {};
let marketplace = {};
let claudePlugin = {};
let claudeMarketplace = {};
let packageJson = {};
try {
  plugin = readJson(pluginPath);
  mcp = readJson(mcpPath);
  marketplace = readJson(marketplacePath);
  claudePlugin = readJson(claudePluginPath);
  claudeMarketplace = readJson(claudeMarketplacePath);
  packageJson = readJson(join(repoRoot, "package.json"));
} catch (error) {
  fail(`Manifest JSON is invalid: ${error.message}`);
}

if (plugin.name !== "marineconnect-ops") fail("Plugin name must be marineconnect-ops");
if (!/^\d+\.\d+\.\d+$/.test(plugin.version ?? "")) fail("Plugin version must be semantic x.y.z");
if (plugin.skills !== "./skills/") fail("Plugin skills path must be ./skills/");
if (plugin.mcpServers !== "./.mcp.json") fail("Plugin MCP path must be ./.mcp.json");
if (plugin.repository !== "https://github.com/Marineconnect/marineconnect-agent-skills") {
  fail("Plugin repository URL does not match the public repository");
}
if (plugin.interface?.brandColor !== "#2E3E91") fail("Plugin brand color must be #2E3E91");

for (const field of ["composerIcon", "logo", "logoDark"]) {
  const asset = plugin.interface?.[field];
  if (typeof asset !== "string" || !requireFile(resolve(pluginRoot, asset ?? ""), `Plugin ${field}`)) {
    fail(`Plugin interface.${field} must reference an existing asset`);
  }
}

if (mcp.mcpServers?.marineconnect?.url !== "https://api.marineconnect.sg/api/v2/mcp") {
  fail("MCP endpoint must match the MarineConnect production MCP URL");
}
// Without this Claude asks for every scope the API offers, FishMap writes included.
if (mcp.mcpServers?.marineconnect?.oauth?.scopes !== "mcp:access") {
  fail("MCP sign-in must ask for the mcp:access scope only");
}

const marketplacePlugin = marketplace.plugins?.find((entry) => entry.name === "marineconnect-ops");
if (marketplace.name !== "marineconnect") fail("Marketplace name must be marineconnect");
if (marketplacePlugin?.source?.source !== "local") fail("Marketplace plugin source must be local");
if (marketplacePlugin?.source?.path !== "./plugins/marineconnect-ops") {
  fail("Marketplace plugin source path is invalid");
}
if (marketplacePlugin?.policy?.installation !== "AVAILABLE") fail("Plugin must be available to install");
if (marketplacePlugin?.policy?.authentication !== "ON_INSTALL") fail("Plugin must authenticate on install");

// Claude finds skills/ and .mcp.json at the plugin root by itself, so its manifest does not list them.
for (const field of ["name", "version", "description", "repository", "license"]) {
  if (claudePlugin[field] !== plugin[field]) {
    fail(`Claude and Codex plugin manifests differ in ${field}: ${claudePlugin[field]} and ${plugin[field]}`);
  }
}
if (packageJson.version !== plugin.version) fail("package.json version must match the plugin version");
if (typeof claudePlugin.icon !== "string" || !requireFile(resolve(pluginRoot, claudePlugin.icon ?? ""), "Claude plugin icon")) {
  fail("Claude plugin icon must reference an existing asset");
}

const claudeMarketplacePlugin = claudeMarketplace.plugins?.find((entry) => entry.name === "marineconnect-ops");
if (claudeMarketplace.name !== "marineconnect") fail("Claude marketplace name must be marineconnect");
if (!claudeMarketplace.owner?.name) fail("Claude marketplace owner.name is required");
if (claudeMarketplacePlugin?.source !== "./plugins/marineconnect-ops") {
  fail("Claude marketplace plugin source path is invalid");
}
if (claudeMarketplacePlugin?.version !== undefined) {
  fail("Set the version in the Claude plugin manifest only, not in the marketplace entry");
}

const actualSkills = readdirSync(skillsRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

if (!sameItems(actualSkills, expectedSkills)) {
  fail(`Skill inventory mismatch. Expected ${expectedSkills.length}, found ${actualSkills.length}`);
}

for (const skillName of actualSkills) {
  const skillPath = join(skillsRoot, skillName, "SKILL.md");
  const agentPath = join(skillsRoot, skillName, "agents", "openai.yaml");
  if (!requireFile(skillPath, `${skillName} instructions`) || !requireFile(agentPath, `${skillName} agent metadata`)) {
    continue;
  }

  const skillContent = readText(skillPath);
  const agentContent = readText(agentPath);
  const frontmatter = parseFrontmatter(skillContent, skillName);

  if (frontmatter.name !== skillName) fail(`${skillName}: folder and frontmatter name differ`);
  if (!frontmatter.description || frontmatter.description.length < 40) {
    fail(`${skillName}: description must clearly explain when the skill applies`);
  }
  if (/\bTODO\b/i.test(skillContent)) fail(`${skillName}: unresolved TODO found`);
  if (!agentContent.includes('brand_color: "#2E3E91"')) fail(`${skillName}: brand color is missing`);
  if (!agentContent.includes('value: "marineconnect"')) fail(`${skillName}: MCP dependency name is missing`);
  if (!agentContent.includes('url: "https://api.marineconnect.sg/api/v2/mcp"')) {
    fail(`${skillName}: MCP endpoint is missing or inconsistent`);
  }
  if (!agentContent.includes(`$${skillName}`)) fail(`${skillName}: default prompt must reference the skill`);
}

const forbiddenExtensions = new Set([".pem", ".key", ".p12", ".pfx", ".mobileprovision"]);
const secretPatterns = [
  [/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/, "private key material"],
  [/\bgh[pousr]_[A-Za-z0-9_]{20,}\b/, "GitHub token"],
  [/\bAKIA[0-9A-Z]{16}\b/, "AWS access key"],
  [/\bsk-[A-Za-z0-9]{20,}\b/, "API secret key"]
];

for (const path of walkFiles(repoRoot)) {
  const name = path.split("/").at(-1);
  const extension = name.includes(".") ? `.${name.split(".").at(-1).toLowerCase()}` : "";
  if (forbiddenExtensions.has(extension) || name === ".env" || name.startsWith(".env.")) {
    fail(`Forbidden sensitive file: ${relative(repoRoot, path)}`);
    continue;
  }

  const buffer = readFileSync(path);
  if (buffer.includes(0)) continue;
  const content = buffer.toString("utf8");
  for (const [pattern, label] of secretPatterns) {
    if (pattern.test(content)) fail(`Possible ${label}: ${relative(repoRoot, path)}`);
  }
}

if (failures.length) {
  console.error(`Validation failed with ${failures.length} issue(s):`);
  for (const message of failures) console.error(`- ${message}`);
  process.exit(1);
}

console.log(`Validated MarineConnect Ops ${plugin.version}: ${actualSkills.length} skills, branded assets, Claude and Codex marketplaces, MCP metadata, and secret scan.`);
