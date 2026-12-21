---
title: Add daisyUI MCP to your coding tool
desc: How to setup daisyUI MCP server in your coding tools so AI can use it to generate the correct daisyUI code based on your prompt.
---

<script>
  import Translate from "$components/Translate.svelte"

  export let data
  const editors = data.editors
</script>

MCP (Model Context Protocol) connects AI applications to tools and resources through a standard protocol. Use a server that provides daisyUI documentation or component examples to give your coding agent context during a task.

## Install daisyUI MCP server

Choose your coding tool:

<div class="not-prose grid grid-cols-2 md:grid-cols-3! py-6 *:-ms-px *:-mt-px">
  {#each editors as editor}
    <a href="/docs/mcp/{editor.slug}/" class="group relative flex">
      <div class="bg-base-100 relative flex w-full flex-col items-center gap-4 overflow-hidden px-4 py-8 border-base-content/5 border-[length:var(--border)] transition-all group-hover:shadow-md group-hover:-translate-y-1 group-focus:shadow-sm group-focus:-translate-y-0.5">
        <div class="grid *:[grid-area:1/1] [&_svg]:size-16 [&_img]:size-16">
          <div class="blur-lg scale-400 saturate-200 group-hover:[transform:scaleY(.4)] [transform:scaleY(.3)] transition-all translate-y-26 duration-300 opacity-5 group-hover:opacity-30">
            <img src="https://img.daisyui.com/images/logos/{editor.icon}" alt="{editor.name}" width="40" height="40" class="not-prose">
          </div>
          <div class="size-full absolute inset-0" style="background: radial-gradient(circle, var(--color-base-100) 25%, transparent 26%),radial-gradient(circle at bottom left, var(--color-base-100) 12%, transparent 13%),radial-gradient(circle at bottom right, var(--color-base-100) 12%, transparent 13%),radial-gradient(circle at top left, var(--color-base-100) 12%, transparent 13%),radial-gradient(circle at top right, var(--color-base-100) 12%, transparent 13%); background-size: 0.25rem 0.25rem;"></div>
          <div class="z-2">
            <img src="https://img.daisyui.com/images/logos/{editor.icon}" alt="{editor.name}" width="40" height="40" class="not-prose">
          </div>
          <div class="z-1 group-hover:opacity-0 brightness-125 group-hover:scale-110 group-hover:duration-800 duration-0 transition-all">
            <img src="https://img.daisyui.com/images/logos/{editor.icon}" alt="{editor.name}" width="40" height="40" class="not-prose">
          </div>
        </div>
        <div class="text-xs z-3 sm:text-sm font-medium transition-colors group-hover:text-base-content text-base-content/60 [text-wrap:balance] text-center">{editor.name}</div>
      </div>
    </a>
  {/each}
</div>
