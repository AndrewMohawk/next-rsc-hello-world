import Link from "next/link"

export default function HomePage() {
  const message = "Hello from a React Server Component"

  return (
    <main className="page">
      <section className="panel">
        <p className="eyebrow">Next.js App Router</p>
        <h1>Hello, world.</h1>
        <p>{message}</p>
        <Link className="button" href="/greeting/world">
          Open greeting
        </Link>
      </section>
    </main>
  )
}
