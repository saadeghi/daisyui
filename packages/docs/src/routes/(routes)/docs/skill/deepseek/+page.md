---
title: Add daisyUI skill to DeepSeek Harness
desc: Set up DeepSeek Harness to generate daisyUI code with a local skill.
layout: docs
---

<script>
  import Translate from "$components/Translate.svelte"
</script>

## Install

DeepSeek Harness reads project skills from `.agents/skills/`. The `skills` installer does not currently list a DeepSeek Harness agent, so use the manual setup:

1. Create `.agents/skills/daisyui/` in your project root.
2. Save the [daisyUI skill](https://daisyui.com/SKILL.md) as `.agents/skills/daisyui/SKILL.md`.
3. Select this project as your workspace in DeepSeek Harness.

See the official [DeepSeek Harness skill reference](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/skill/skill-filesystem/README.md) for supported paths and file formats.

## Usage

Ask your agent:

```md:prompt
Make a login form. Use the daisyUI skill.
```

## Blueprint MCP

Follow the [Blueprint setup guide for DeepSeek Harness](/blueprint/deepseek/) to add components and page templates through MCP.
