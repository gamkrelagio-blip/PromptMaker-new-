"use client"

import { useRouter } from "next/navigation"
import { useLang } from "@/components/LanguageContext"
import { TEMPLATES } from "@/lib/options"

const CATEGORY_STYLES: Record<string, { accent: string; bg: string }> = {
  cinematic: { accent: "#6366f1", bg: "rgba(99,102,241,0.08)" },
  nature:    { accent: "#22c55e", bg: "rgba(34,197,94,0.08)" },
  urban:     { accent: "#f59e0b", bg: "rgba(245,158,11,0.08)" },
  fantasy:   { accent: "#a855f7", bg: "rgba(168,85,247,0.08)" },
  portrait:  { accent: "#ec4899", bg: "rgba(236,72,153,0.08)" }
}

const CATEGORY_ICONS: Record<string, string> = {
  cinematic: "🎬", nature: "🌿", urban: "🌆", fantasy: "🔮", portrait: "👤"
}

export default function TemplatesPage() {
  const { t } = useLang()
  const router = useRouter()

  const useTemplate = (id: string) => {
    localStorage.setItem("hf_template", id)
    router.push("/")
  }

  return (
    <div style={{ maxWidth: 860, margin: "0 auto" }}>
      {/* Header */}
      <div style={{ padding: "40px 0 36px" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          padding: "4px 14px", borderRadius: 999,
          border: "1px solid rgba(124,58,237,0.3)",
          background: "rgba(124,58,237,0.08)",
          fontSize: 12, color: "#a855f7", fontWeight: 600,
          marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.08em"
        }}>
          ◈ Ready-made Templates
        </div>
        <h1 style={{
          fontSize: 36, fontWeight: 800,
          background: "linear-gradient(135deg, #f1f0ff, #a855f7)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
          marginBottom: 8
        }}>{t.templates.title}</h1>
        <p style={{ color: "#6b6a8a", fontSize: 15 }}>{t.templates.subtitle}</p>
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))", gap: 16 }}>
        {TEMPLATES.map(tpl => {
          const s = CATEGORY_STYLES[tpl.category]
          return (
            <div key={tpl.id} style={{
              background: "#12121f",
              border: `1px solid ${s.accent}33`,
              borderRadius: 16,
              padding: 24,
              display: "flex", flexDirection: "column", gap: 14,
              transition: "all 0.2s",
            }}>
              {/* Category badge */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  padding: "3px 10px", borderRadius: 999,
                  background: s.bg,
                  border: `1px solid ${s.accent}44`,
                  fontSize: 12, color: s.accent, fontWeight: 600
                }}>
                  {CATEGORY_ICONS[tpl.category]} {t.templates.categories[tpl.category as keyof typeof t.templates.categories]}
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: "#f1f0ff", marginBottom: 8 }}>{tpl.title}</h3>
                <p style={{ fontSize: 13, color: "#6b6a8a", lineHeight: 1.6 }}>{tpl.subject}</p>
              </div>

              {/* Tags */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {[tpl.style, tpl.mood, tpl.camera, tpl.lighting].map(tag => (
                  <span key={tag} style={{
                    fontSize: 11, padding: "3px 10px",
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid #1e1e35",
                    color: "#6b6a8a"
                  }}>{tag}</span>
                ))}
              </div>

              <button
                onClick={() => useTemplate(tpl.id)}
                style={{
                  width: "100%", padding: "10px 0",
                  borderRadius: 12,
                  background: `linear-gradient(135deg, ${s.accent}cc, ${s.accent}88)`,
                  border: "none", color: "white",
                  fontSize: 14, fontWeight: 600, cursor: "pointer",
                  transition: "all 0.2s",
                  boxShadow: `0 0 15px ${s.accent}33`
                }}
              >
                {t.templates.use} →
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
