import { redirect } from "@sveltejs/kit"

const destination = [301, "/docs/skill/grok/"]

export function load() {
  redirect(...destination)
}
