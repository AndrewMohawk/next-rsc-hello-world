"use client"

import { helloWorld } from "./message"

export default function GreetingButton() {
  async function refreshGreeting() {
    await helloWorld("World")
  }

  return (
    <button type="button" onClick={refreshGreeting}>
      Refresh greeting
    </button>
  )
}
