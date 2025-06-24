import type { Metadata } from "next"
import { ThemeProvider } from "next-themes"
import { Inter } from "next/font/google"
import "../globals.css"
import { siteConfig } from "../siteConfig"

const inter = Inter({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-inter",
})

export const metadata: Metadata = {
    metadataBase: new URL("https://proclogic.be"),
    title: siteConfig.name,
    description: siteConfig.description,
    keywords: ["overheidsopdrachten", "publieke sector", "publieke aanbestedingen", "aanbesteding"],
    authors: [
        {
            name: "Mehmet Köse",
            url: "https://koselogic.be",
        },
    ],
    creator: "Mehmet Köse",
    openGraph: {
        type: "website",
        locale: "nl_BE",
        url: siteConfig.url,
        title: siteConfig.name,
        description: siteConfig.description,
        siteName: siteConfig.name,
    },
    icons: {
        icon: "/favicon.ico",
    },
}

export default function NoNavbarLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <ThemeProvider
            attribute="class"
            defaultTheme="light"
            disableTransitionOnChange
        >
            {children}
        </ThemeProvider>
    )
}
