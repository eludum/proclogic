import type { Metadata } from "next"

// Post-checkout landing page, only reachable from Stripe.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function Layout({
    children,
  }: Readonly<{
    children: React.ReactNode
  }>) {
    return <main className="mx-auto mt-36 max-w-6xl">{children}</main>
  }
  