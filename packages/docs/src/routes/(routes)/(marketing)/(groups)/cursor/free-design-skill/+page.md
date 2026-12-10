---
title: Grok Build free design skill
desc: Install the free daisyUI design skill for Grok Build Agent Mode to generate component-aware Tailwind CSS UI.
layout: contentLanding
keywords: cursor free design skill, free cursor skill, daisyui cursor skill
---

<script>
  import Translate from "$components/Translate.svelte"
</script>

A Grok Build free [design skill](/cursor/best-design-skill-2026/) gives Agent Mode reusable UI instructions without paid tooling. It is a good starting point when Grok Build-generated screens look inconsistent or too utility-heavy.

## The prompt problem

A long UI prompt often repeats the same rules: use consistent buttons, keep dark mode readable, align form controls, and avoid random styling. The daisyUI skill moves those rules into [reusable context](/cursor/ui-design-skill-guide/).

<span id="what-cursor-learns"></span>

## What Grok Build learns

daisyUI uses component classes that carry intent:

```html
<div class="alert alert-warning">
  <span>API keys are visible only once.</span>
</div>
```

Grok Build can preserve that warning pattern across follow-up edits.

## Install

```sh:Terminal
npx skills add saadeghi/daisyui --agent grok --yes
```

Prompt: "Build a newsletter signup page with daisyUI skill. Include validation, a success alert, and a privacy link." See [daisyUI skill for Grok Build](/docs/skill/grok/).

## When to use it

Use the free skill when Grok Build is generating interface code directly in your project. It is most helpful for focused tasks: form pages, dashboard sections, settings screens, and component refactors.

If you ask Grok Build to build an entire product from scratch, also give it page structure and content requirements. The skill improves component choices, but it does not replace product direction. Clear intent plus daisyUI context is the reliable combination.
