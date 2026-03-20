---
name: blockscout-analysis
description: >-
  Installer of a `blockscout-analysis` skill for different agents. The installed skill will be used for blockchain data analysis and scripting using the Blockscout MCP Server. Guides agents to use native tools, REST API scripts, or hybrid flows for multi-chain EVM data
---

# Blockscout Agent Skills Installer

**Your job:** install a `blockscout-analysis` skill to a proper agent using a provided for an agent approach

## Setup

There are listed different installation guides for different agent. First of all define which agent wants to install the skill, then use a proper guide to install the `blockscout-analysis` skill

### Claude Code

No separate MCP server configuration needed — it is set up automatically as part of the plugin installation.

```sh
claude plugin marketplace add blockscout/agent-skills
claude plugin install blockscout-analysis@blockscout-ai
```

### Gemini CLI

```sh
gemini mcp add --transport http blockscout https://mcp.blockscout.com/mcp
gemini skills install https://github.com/blockscout/agent-skills --path blockscout-analysis
```

### Codex CLI

Configure the MCP server first:

```sh
codex mcp add blockscout --url https://mcp.blockscout.com/mcp
```

Then run `codex` and prompt:

```plaintext
$skill-installer Install the skill from https://github.com/blockscout/agent-skills, path `blockscout-analysis`
```

Restart Codex to pick up the skill. Before prompting, make sure that either `network_access` is allowed for the sandbox or "Full access" is granted.
