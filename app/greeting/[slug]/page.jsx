import Link from "next/link"
import { Suspense } from "react"
import GreetingButton from "./GreetingButton"
import { helloWorld } from "./message"

export default function GreetingPage() {
  return (
    <main className="page">
      <section className="panel">
        <p className="eyebrow">React Server Components</p>
        <h1>Greeting</h1>
        <Suspense fallback={<p>Loading greeting...</p>}>
          <GreetingContent />
        </Suspense>
      </section>
    </main>
  )
}

async function GreetingContent() {
  const greeting = await helloWorld("World")

  return (
    <>
      {greeting}
      <div className="actions">
        <GreetingButton />
        <Link className="button" href="/">
          Back home
        </Link>
      </div>
    </>
  )
}
