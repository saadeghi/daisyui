---
title: Code editors and LLM setup
desc: How to use code editors, LLMs (large language models) and MCP (Model Context Protocol) servers to generate Tailwind CSS and daisyUI code
---

<script>
  import Translate from "$components/Translate.svelte"
  
const editors = [
  { name: "VSCode", slug: "vscode", icon: "vscode" },
  { name: "Grok Build", slug: "cursor", icon: "grok", href: "/docs/skill/grok/" },
  { name: "Zed", slug: "zed", icon: "zed" },
  { name: "Windsurf", slug: "windsurf", icon: "windsurf" },
  { name: "Claude Desktop", slug: "claude", icon: "claude" },
  { name: "Claude Code", slug: "claudecode", icon: "claude" },
  { name: "ChatGPT", slug: "chatgpt", icon: "chatgpt" },
  { name: "Gemini", slug: "gemini", icon: "gemini" },
  { name: "Grok", slug: "grok", icon: "grok" },
  { name: "Cline – VSCode", slug: "cline", icon: "cline" },
]
</script>

## Pick your tool

Let's setup your code editors and LLMs to correctly generate daisyUI code based on your prompt.

<div class="not-prose grid grid-cols-2 md:grid-cols-3! py-6 *:-ms-px *:-mt-px">
  {#each editors as editor}
    <a href={editor.href ?? `/docs/editor/${editor.slug}/`} class="group relative flex">
      <div class="bg-base-100 relative flex w-full flex-col items-center gap-4 overflow-hidden px-4 py-8 border-base-content/5 border-[length:var(--border)] transition-all group-hover:shadow-md group-hover:-translate-y-1 group-focus:shadow-sm group-focus:-translate-y-0.5">
        <div class="grid *:[grid-area:1/1] [&_svg]:size-16 [&_img]:size-16">
          <div class="blur-lg scale-400 saturate-200 group-hover:[transform:scaleY(.4)] [transform:scaleY(.3)] transition-all translate-y-26 duration-300 opacity-5 group-hover:opacity-30">
            <img src="https://img.daisyui.com/images/logos/{editor.icon}.webp" alt="{editor.name}" width="40" height="40" class="not-prose">
          </div>
          <div class="size-full absolute inset-0" style="background: radial-gradient(circle, var(--color-base-100) 25%, transparent 26%),radial-gradient(circle at bottom left, var(--color-base-100) 12%, transparent 13%),radial-gradient(circle at bottom right, var(--color-base-100) 12%, transparent 13%),radial-gradient(circle at top left, var(--color-base-100) 12%, transparent 13%),radial-gradient(circle at top right, var(--color-base-100) 12%, transparent 13%); background-size: 0.25rem 0.25rem;"></div>
          <div class="z-2">
            <img src="https://img.daisyui.com/images/logos/{editor.icon}.webp" alt="{editor.name}" width="40" height="40" class="not-prose">
          </div>
          <div class="z-1 group-hover:opacity-0 brightness-125 group-hover:scale-110 group-hover:duration-800 duration-0 transition-all">
            <img src="https://img.daisyui.com/images/logos/{editor.icon}.webp" alt="{editor.name}" width="40" height="40" class="not-prose">
          </div>
        </div>
        <div class="text-xs z-3 sm:text-sm font-medium transition-colors group-hover:text-base-content text-base-content/60 [text-wrap:balance] text-center">{editor.name}</div>
      </div>
    </a>
  {/each}
</div>
