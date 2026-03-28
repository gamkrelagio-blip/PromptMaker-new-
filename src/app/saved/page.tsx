"use client"

import { useEffect, useState } from "react"
import { useLang } from "@/components/LanguageContext"

interface SavedPrompt {
  id: number
  prompt: string
  date: string
}

export default function SavedPage() {
  const { t } = useLang()
  const [prompts, setPrompts] = useState<SavedPrompt[]>([])
  const [copied, setCopied] = useState<number | null>(null)

  useEffect(() => {
    setPrompts(JSON.parse(localStorage.getItem("hf_prompts") || "[]"))
  }, [])

  const remove = (id: number) => {
    const updated = prompts.filter(p => p.id !== id)
    setPrompts(updated)
    localStorage.setItem("hf_prompts", JSON.stringify(updated))
  }

  const copy = (id: number, text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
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
          ◉ Your Collection
        </div>
        <h1 style={{
          fontSize: 36, fontWeight: 800,
          background: "linear-gradient(135deg, #f1f0ff, #a855f7)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
          marginBottom: 8
        }}>{t.saved.title}</h1>
        {prompts.length > 0 && (
          <p style={{ color: "#6b6a8a", fontSize: 15 }}>{prompts.length} prompts saved</p>
        )}
      </div>

      {prompts.length === 0 ? (
        <div style={{
          textAlign: "center", padding: "80px 0",
          background: "#12121f", borderRadius: 20,
          border: "1px solid #1e1e35"
        }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>💾</div>
          <p style={{ color: "#4a4a6a", fontSize: 15 }}>{t.saved.empty}</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {prompts.map((p, i) => (
            <div key={p.id} style={{
              background: "#12121f",
              border: "1px solid #1e1e35",
              borderRadius: 16,
              padding: "20px 24px",
              display: "flex", flexDirection: "column", gap: 12
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{
                  fontSize: 11, fontWeight: 600,
                  color: "#a855f7",
                  background: "rgba(168,85,247,0.1)",
                  padding: "2px 8px", borderRadius: 999
                }}>
                  #{prompts.length - i}
                </span>
                <span style={{ fontSize: 11, color: "#4a4a6a" }}>
                  {new Date(p.date).toLocaleString()}
                </span>
              </div>

              <p style={{
                color: "#c8c7e8", lineHeight: 1.7, fontSize: 14,
                padding: "14px 16px",
                background: "rgba(0,0,0,0.25)",
                borderRadius: 10,
                border: "1px solid rgba(124,58,237,0.1)"
              }}>
                {p.prompt}
              </p>

              <div style={{ display: "flex", gap: 8 }}>
                <button
                  onClick={() => copy(p.id, p.prompt)}
                  style={{
                    padding: "7px 18px",
                    borderRadius: 10,
                    background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                    border: "none", color: "white",
                    fontSize: 13, fontWeight: 600, cursor: "pointer",
                    transition: "all 0.15s",
                    boxShadow: "0 0 12px rgba(124,58,237,0.3)"
                  }}
                >
                  {copied === p.id ? "✓ Copied" : `📋 ${t.saved.copy}`}
                </button>
                <button
                  onClick={() => remove(p.id)}
                  style={{
                    padding: "7px 18px",
                    borderRadius: 10,
                    background: "transparent",
                    border: "1px solid #1e1e35",
                    color: "#6b6a8a",
                    fontSize: 13, fontWeight: 500, cursor: "pointer",
                    transition: "all 0.15s"
                  }}
                  onMouseEnter={e => {
                    (e.target as HTMLElement).style.borderColor = "#ef4444"
                    ;(e.target as HTMLElement).style.color = "#ef4444"
                  }}
                  onMouseLeave={e => {
                    (e.target as HTMLElement).style.borderColor = "#1e1e35"
                    ;(e.target as HTMLElement).style.color = "#6b6a8a"
                  }}
                >
                  🗑 {t.saved.delete}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
