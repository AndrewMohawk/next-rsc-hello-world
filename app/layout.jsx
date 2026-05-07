import "./globals.css"

export const metadata = {
  title: "Next RSC Hello World",
  description: "A minimal Next.js React Server Components app",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
