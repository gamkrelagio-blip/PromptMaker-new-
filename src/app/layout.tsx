import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/Navbar"
import { LanguageProvider } from "@/components/LanguageContext"

const geist = Geist({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "PromptCraft — Higsfield AI Video Prompts",
  description: "Build perfect AI video prompts for Higsfield.ai in Georgian and English",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={geist.className}>
        <LanguageProvider>
          <Navbar />
          <main style={{ maxWidth: 900, margin: "0 auto", padding: "0 20px 60px" }}>
            {children}
          </main>
        </LanguageProvider>
      </body>
    </html>
  )
}
