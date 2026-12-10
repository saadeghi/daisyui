---
title: Install Blueprint MCP for DeepSeek Harness
desc: Install daisyUI Blueprint MCP server for DeepSeek Harness.
layout: docs
---

<script>
  import Translate from "$components/Translate.svelte"
</script>

### Step 1: License key

Get a [Blueprint license key](/blueprint/checkout/). Install Node.js to use `npx`.

### Step 2: Configure MCP settings

Create a file named `blueprint.cordis.yml` with this configuration. Replace the license and email placeholders. The `FIGMA` value is optional; remove it if you do not need Figma conversion.

```yaml
- insert:
    - id: daisyui-blueprint
      name: '@deepseek-ai/dsh-mcp-client'
      config:
        serverName: daisyui_blueprint
        transport: stdio
        command: npx
        args: ['-y', 'daisyui-blueprint@latest']
        env:
          LICENSE: YOUR_LICENSE_KEY
          EMAIL: YOUR_EMAIL
          FIGMA: YOUR_FIGMA_API_KEY
```

Start DeepSeek Harness with this file:

```sh
npx @deepseek-ai/dsh web --patch ./blueprint.cordis.yml
```

Select your project workspace in the Web UI. Blueprint tools appear with the `mcp__daisyui_blueprint__` prefix. DeepSeek Harness does not support MCP prompt templates.

See the official [MCP client reference](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/mcp/mcp-client/README.md) and [MCP configuration guide](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/user/guide/mcp-memory.md).

### Step 3: Use Blueprint

Ask your agent:

```md:prompt
Use Blueprint MCP to build a login page with daisyUI.
```

[Next: Set up the Figma API](/blueprint/figma/)
