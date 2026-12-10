import { redirect } from "@sveltejs/kit"

const destination = [301, "/blueprint/grok/"]

export function load() {
  redirect(...destination)
}
