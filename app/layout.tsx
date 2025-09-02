import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { MainNav } from "@/components/main-nav"
import { AuthProvider } from "@/components/auth-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteFooter } from "@/components/site-footer" // Import the new footer

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "My Portfolio",
  description: "A modern portfolio website built with Next.js and Shadcn/ui.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <AuthProvider>
            <div className="flex min-h-screen flex-col">
              {" "}
              {/* Added flex container for sticky footer */}
              <MainNav />
              <main className="flex-1">{children}</main>
              <SiteFooter /> {/* Add the new footer here */}
            </div>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
