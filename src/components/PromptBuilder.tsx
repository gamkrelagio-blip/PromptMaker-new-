"use client"

import { useState } from "react"
import { useLang } from "./LanguageContext"
import { STYLES, MOODS, CAMERA_MOVEMENTS, LIGHTING, TIME_OF_DAY, PACE } from "@/lib/options"
import { buildPrompt, cn } from "@/lib/utils"

interface FormState {
  subject: string
  style: string
  mood: string
  camera: string
  lighting: string
  time: string
  pace: string
  extra: string
}

const empty: FormState = {
  subject: "", style: "", mood: "", camera: "",
  lighting: "", time: "", pace: "", extra: ""
}

// Icons for each option
const STYLE_ICONS: Record<string, string> = {
  "Cinematic": "🎬", "Hyper-realistic": "📷", "Anime": "✨", "Neon noir": "🌆",
  "Vintage film": "📽️", "Documentary": "🎥", "Dreamlike": "☁️", "Dark fantasy": "🔮",
  "Studio quality": "⭐", "Raw & gritty": "💀"
}
const MOOD_ICONS: Record<string, string> = {
  "Epic & dramatic": "⚔️", "Peaceful & calm": "🌿", "Mysterious": "🌑", "Romantic": "🌹",
  "Tense & suspenseful": "⚡", "Joyful & vibrant": "🎉", "Melancholic": "🌧️", "Ethereal": "🌙",
  "Dark & ominous": "💀", "Nostalgic": "🕰️"
}
const CAMERA_ICONS: Record<string, string> = {
  "Slow zoom in": "🔍", "Slow zoom out": "🔎", "Pan left": "◀️", "Pan right": "▶️",
  "Drone aerial shot": "🚁", "Tracking shot": "🎯", "Static shot": "⬛", "Handheld shaky": "📳",
  "360 orbit": "🔄", "Dolly push": "➡️", "Crane up": "⬆️", "Tilt down": "⬇️"
}
const LIGHTING_ICONS: Record<string, string> = {
  "Golden hour": "🌅", "Blue hour": "🌆", "Neon lights": "💡", "Soft studio light": "🔆",
  "Hard dramatic shadows": "🌗", "Moonlight": "🌕", "Candlelight": "🕯️", "Foggy diffused": "🌫️",
  "Harsh sunlight": "☀️", "Bioluminescent": "🔵"
}
const TIME_ICONS: Record<string, string> = {
  "Dawn": "🌄", "Morning": "🌤️", "Midday": "☀️", "Afternoon": "🌥️",
  "Sunset": "🌇", "Dusk": "🌆", "Night": "🌃", "Midnight": "🌑"
}
const PACE_ICONS: Record<string, string> = {
  "Very slow & cinematic": "🐢", "Slow": "🚶", "Medium": "🚴", "Fast-paced": "🏃", "Rapid cuts": "⚡"
}

// Section config
const SECTION_CONFIG: Record<string, { icon: string; color: string; bg: string; border: string }> = {
  style:   { icon: "🎨", color: "#818cf8", bg: "rgba(99,102,241,0.06)",  border: "rgba(99,102,241,0.2)" },
  mood:    { icon: "🎭", color: "#f472b6", bg: "rgba(244,114,182,0.06)", border: "rgba(244,114,182,0.2)" },
  camera:  { icon: "🎥", color: "#34d399", bg: "rgba(52,211,153,0.06)",  border: "rgba(52,211,153,0.2)" },
  lighting:{ icon: "💡", color: "#fbbf24", bg: "rgba(251,191,36,0.06)",  border: "rgba(251,191,36,0.2)" },
  time:    { icon: "🕐", color: "#60a5fa", bg: "rgba(96,165,250,0.06)",  border: "rgba(96,165,250,0.2)" },
  pace:    { icon: "⏱️", color: "#c084fc", bg: "rgba(192,132,252,0.06)", border: "rgba(192,132,252,0.2)" },
}

function Chip({ label, icon, selected, color, onClick }: {
  label: string; icon?: string; selected: boolean; color: string; onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "inline-flex", alignItems: "center", gap: 5,
        padding: "7px 13px",
        borderRadius: 10,
        fontSize: 13,
        fontWeight: selected ? 600 : 400,
        border: selected ? `1px solid ${color}99` : "1px solid #1e1e35",
        background: selected ? `${color}22` : "rgba(255,255,255,0.02)",
        color: selected ? color : "#6b6a8a",
        cursor: "pointer",
        transition: "all 0.15s",
        boxShadow: selected ? `0 0 10px ${color}33` : "none",
        whiteSpace: "nowrap"
      }}
      onMouseEnter={e => {
        if (!selected) {
          (e.currentTarget as HTMLElement).style.borderColor = `${color}55`
          ;(e.currentTarget as HTMLElement).style.color = color
          ;(e.currentTarget as HTMLElement).style.background = `${color}11`
        }
      }}
      onMouseLeave={e => {
        if (!selected) {
          (e.currentTarget as HTMLElement).style.borderColor = "#1e1e35"
          ;(e.currentTarget as HTMLElement).style.color = "#6b6a8a"
          ;(e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.02)"
        }
      }}
    >
      {icon && <span style={{ fontSize: 14 }}>{icon}</span>}
      {label}
    </button>
  )
}

function Section({ sectionKey, title, options, iconMap, value, onChange }: {
  sectionKey: string
  title: string
  options: string[]
  iconMap?: Record<string, string>
  value: string
  onChange: (v: string) => void
}) {
  const cfg = SECTION_CONFIG[sectionKey]

  return (
    <div style={{
      background: cfg.bg,
      border: `1px solid ${cfg.border}`,
      borderRadius: 14,
      padding: "16px 18px",
    }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <div style={{
          width: 28, height: 28, borderRadius: 8,
          background: `${cfg.color}22`,
          border: `1px solid ${cfg.color}44`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 14
        }}>
          {cfg.icon}
        </div>
        <span style={{
          fontSize: 12, fontWeight: 700, textTransform: "uppercase",
          letterSpacing: "0.08em", color: cfg.color
        }}>
          {title}
        </span>
        {value && (
          <span style={{
            marginLeft: "auto", fontSize: 11, padding: "2px 8px",
            borderRadius: 999, background: `${cfg.color}22`,
            border: `1px solid ${cfg.color}44`, color: cfg.color, fontWeight: 600
          }}>
            ✓ {value}
          </span>
        )}
      </div>

      {/* Chips */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
        {options.map(opt => (
          <Chip
            key={opt}
            label={opt}
            icon={iconMap?.[opt]}
            selected={value === opt}
            color={cfg.color}
            onClick={() => onChange(value === opt ? "" : opt)}
          />
        ))}
      </div>
    </div>
  )
}

export default function PromptBuilder({ initialValues }: { initialValues?: Partial<FormState> }) {
  const { t } = useLang()
  const [form, setForm] = useState<FormState>({ ...empty, ...initialValues })
  const [prompt, setPrompt] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [savedMsg, setSavedMsg] = useState(false)

  const set = (key: keyof FormState) => (v: string) => setForm(f => ({ ...f, [key]: v }))

  const generate = () => setPrompt(buildPrompt(form))

  const aiSuggest = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      if (data.prompt) setPrompt(data.prompt)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  const copy = () => {
    navigator.clipboard.writeText(prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const save = () => {
    const saved = JSON.parse(localStorage.getItem("hf_prompts") || "[]")
    saved.unshift({ id: Date.now(), prompt, form, date: new Date().toISOString() })
    localStorage.setItem("hf_prompts", JSON.stringify(saved.slice(0, 50)))
    setSavedMsg(true)
    setTimeout(() => setSavedMsg(false), 2000)
  }

  // Count filled fields
  const filledCount = Object.values(form).filter(v => v.trim()).length

  return (
    <div style={{ maxWidth: 860, margin: "0 auto" }}>
      {/* Hero header */}
      <div style={{ textAlign: "center", padding: "40px 0 36px" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          padding: "4px 14px", borderRadius: 999,
          border: "1px solid rgba(124,58,237,0.3)",
          background: "rgba(124,58,237,0.08)",
          fontSize: 12, color: "#a855f7", fontWeight: 600,
          marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.08em"
        }}>
          ⚡ Higsfield.ai Video Prompts
        </div>
        <h1 style={{
          fontSize: 42, fontWeight: 800, lineHeight: 1.1,
          background: "linear-gradient(135deg, #f1f0ff 0%, #a855f7 50%, #ec4899 100%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
          marginBottom: 12
        }}>
          {t.builder.title}
        </h1>
        <p style={{ color: "#6b6a8a", fontSize: 16 }}>{t.builder.subtitle}</p>
      </div>

      {/* Builder card */}
      <div className="card" style={{ padding: 28, marginBottom: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

          {/* Subject */}
          <div style={{
            background: "rgba(124,58,237,0.05)",
            border: "1px solid rgba(124,58,237,0.2)",
            borderRadius: 14, padding: "16px 18px"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <div style={{
                width: 28, height: 28, borderRadius: 8,
                background: "rgba(124,58,237,0.2)",
                border: "1px solid rgba(124,58,237,0.4)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14
              }}>🎬</div>
              <span style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#a855f7" }}>
                {t.builder.subject}
              </span>
            </div>
            <textarea
              value={form.subject}
              onChange={e => set("subject")(e.target.value)}
              placeholder={t.builder.subject_placeholder}
              rows={2}
              className="input-field"
              style={{ resize: "none" }}
            />
          </div>

          {/* Progress indicator */}
          {filledCount > 0 && (
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ flex: 1, height: 3, borderRadius: 99, background: "#1e1e35", overflow: "hidden" }}>
                <div style={{
                  height: "100%", borderRadius: 99,
                  background: "linear-gradient(90deg, #7c3aed, #ec4899)",
                  width: `${(filledCount / 8) * 100}%`,
                  transition: "width 0.3s ease"
                }} />
              </div>
              <span style={{ fontSize: 11, color: "#4a4a6a", whiteSpace: "nowrap" }}>{filledCount}/8 filled</span>
            </div>
          )}

          <Section sectionKey="style"    title={t.builder.style}    options={STYLES}            iconMap={STYLE_ICONS}   value={form.style}    onChange={set("style")} />
          <Section sectionKey="mood"     title={t.builder.mood}     options={MOODS}             iconMap={MOOD_ICONS}    value={form.mood}     onChange={set("mood")} />
          <Section sectionKey="camera"   title={t.builder.camera}   options={CAMERA_MOVEMENTS}  iconMap={CAMERA_ICONS}  value={form.camera}   onChange={set("camera")} />
          <Section sectionKey="lighting" title={t.builder.lighting} options={LIGHTING}           iconMap={LIGHTING_ICONS} value={form.lighting} onChange={set("lighting")} />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <Section sectionKey="time" title={t.builder.time}     options={TIME_OF_DAY} iconMap={TIME_ICONS} value={form.time} onChange={set("time")} />
            <Section sectionKey="pace" title={t.builder.duration} options={PACE}        iconMap={PACE_ICONS} value={form.pace} onChange={set("pace")} />
          </div>

          {/* Extra */}
          <div style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid #1e1e35",
            borderRadius: 14, padding: "16px 18px"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
              <div style={{
                width: 28, height: 28, borderRadius: 8,
                background: "rgba(255,255,255,0.05)",
                border: "1px solid #2a2a45",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14
              }}>✏️</div>
              <span style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#6b6a8a" }}>
                {t.builder.extra}
              </span>
            </div>
            <input
              value={form.extra}
              onChange={e => set("extra")(e.target.value)}
              placeholder={t.builder.extra_placeholder}
              className="input-field"
            />
          </div>

          {/* Action buttons */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", paddingTop: 4 }}>
            <button onClick={generate} className="btn-primary">
              {t.builder.generate}
            </button>
            <button onClick={aiSuggest} disabled={loading} className="btn-ai">
              {loading ? (
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ display: "inline-block", animation: "spin 1s linear infinite" }}>◌</span>
                  Generating...
                </span>
              ) : `✨ ${t.builder.ai_suggest}`}
            </button>
            <button onClick={() => { setForm(empty); setPrompt("") }} className="btn-ghost">
              {t.builder.clear}
            </button>
          </div>
        </div>
      </div>

      {/* Result */}
      {prompt && (
        <div className="card-glow" style={{ padding: 28 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{
                width: 8, height: 8, borderRadius: "50%",
                background: "linear-gradient(135deg, #7c3aed, #ec4899)",
                boxShadow: "0 0 8px rgba(124,58,237,0.8)"
              }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: "#a855f7", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                {t.builder.result_title}
              </span>
            </div>
            <span style={{ fontSize: 12, color: "#4a4a6a" }}>{prompt.split(" ").length} words</span>
          </div>

          <p style={{
            color: "#e8e7ff", lineHeight: 1.75, fontSize: 15,
            padding: "16px 20px",
            background: "rgba(0,0,0,0.3)",
            borderRadius: 12,
            border: "1px solid rgba(124,58,237,0.15)",
            marginBottom: 16
          }}>
            {prompt}
          </p>

          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={copy} className="btn-primary" style={{ fontSize: 14 }}>
              {copied ? `✓ ${t.builder.copied}` : `📋 ${t.builder.copy}`}
            </button>
            <button onClick={save} className="btn-ghost" style={{ fontSize: 14 }}>
              {savedMsg ? `✓ ${t.builder.saved_msg}` : `💾 ${t.builder.save}`}
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}
