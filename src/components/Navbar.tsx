"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLang } from "./LanguageContext"
import { cn } from "@/lib/utils"

export default function Navbar() {
  const { t, lang, setLang } = useLang()
  const pathname = usePathname()

  const links = [
    { href: "/", label: t.nav.builder, icon: "✦" },
    { href: "/templates", label: t.nav.templates, icon: "◈" },
    { href: "/saved", label: t.nav.saved, icon: "◉" },
  ]

  return (
    <nav style={{
      borderBottom: "1px solid #1e1e35",
      background: "rgba(7,7,16,0.85)",
      backdropFilter: "blur(20px)",
      position: "sticky",
      top: 0,
      zIndex: 50,
    }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 56 }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none", cursor: "pointer" }}>
            <div style={{
              width: 28, height: 28,
              background: "linear-gradient(135deg, #7c3aed, #ec4899)",
              borderRadius: 8,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 14,
              boxShadow: "0 0 15px rgba(124,58,237,0.4)"
            }}>⚡</div>
            <span style={{
              fontWeight: 700,
              fontSize: 16,
              background: "linear-gradient(135deg, #a855f7, #ec4899)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text"
            }}>PromptCraft</span>
            <span style={{ fontSize: 11, color: "#4a4a6a", fontWeight: 500, marginLeft: 2 }}>for Higsfield</span>
          </Link>

          {/* Nav links */}
          <div style={{ display: "flex", gap: 2 }}>
            {links.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={cn("nav-link", pathname === link.href && "nav-link-active")}
              >
                <span style={{ marginRight: 5, opacity: 0.7 }}>{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Lang toggle */}
        <button
          onClick={() => setLang(lang === "en" ? "ka" : "en")}
          style={{
            padding: "5px 0",
            width: 120,
            textAlign: "center",
            borderRadius: 8,
            border: "1px solid #1e1e35",
            background: "transparent",
            color: "#8b8aa8",
            fontSize: 13,
            cursor: "pointer",
            transition: "all 0.15s",
            fontWeight: 500
          }}
          onMouseEnter={e => {
            (e.target as HTMLElement).style.borderColor = "#7c3aed"
            ;(e.target as HTMLElement).style.color = "#a855f7"
          }}
          onMouseLeave={e => {
            (e.target as HTMLElement).style.borderColor = "#1e1e35"
            ;(e.target as HTMLElement).style.color = "#8b8aa8"
          }}
        >
          {lang === "en" ? "🇬🇪 ქართული" : "🇬🇧 English"}
        </button>
      </div>
    </nav>
  )
}
