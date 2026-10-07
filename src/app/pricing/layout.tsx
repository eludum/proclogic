import type { Metadata } from "next"

export const metadata: Metadata = {
  alternates: { canonical: "/pricing" },
}

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <main className="mx-auto mt-36 max-w-6xl">{children}</main>
}
