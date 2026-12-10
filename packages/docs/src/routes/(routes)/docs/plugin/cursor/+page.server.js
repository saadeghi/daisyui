import { redirect } from "@sveltejs/kit"

const destination = [301, "/docs/plugin/grok/"]

export function load() {
  redirect(...destination)
}
