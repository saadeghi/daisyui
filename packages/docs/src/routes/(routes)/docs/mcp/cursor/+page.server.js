import { redirect } from "@sveltejs/kit"

const destination = [301, "/docs/mcp/grok/"]

export function load() {
  redirect(...destination)
}
