---
title: Install Blueprint MCP for Pi
desc: Install daisyUI Blueprint MCP server for Pi.
layout: docs
---

<script>
  import Translate from "$components/Translate.svelte"
</script>

### Step 1: License key

Get a [Blueprint license key](/blueprint/checkout/). Install Node.js to use `npx`.

### Step 2: Configure MCP settings

Add this server to `~/.pi/agent/mcp.json`. Keep any existing settings and servers. Replace the license and email placeholders. The `FIGMA` value is optional; remove it if you do not need Figma conversion.

```json
{
  "mcpServers": {
    "daisyui-blueprint": {
      "command": "npx",
      "args": [
        "-y",
        "daisyui-blueprint@latest"
      ],
      "env": {
        "LICENSE": "YOUR_LICENSE_KEY",
        "EMAIL": "YOUR_EMAIL",
        "FIGMA": "YOUR_FIGMA_API_KEY"
      }
    }
  }
}
```

Run `pi mcp list` to check the connection. In an open Pi session, run `/reload` after you change the file.

See the [Pi MCP documentation](https://docs.pi.dev/latest/mcp) for more information.

### Step 3: Use Blueprint

Ask your agent:

```md:prompt
Use Blueprint MCP to build a login page with daisyUI.
```

[Next: Set up the Figma API](/blueprint/figma/)
