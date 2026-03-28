import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function buildPrompt({
  subject, style, mood, camera, lighting, time, pace, extra
}: {
  subject: string
  style: string
  mood: string
  camera: string
  lighting: string
  time: string
  pace: string
  extra: string
}) {
  const parts = []
  if (subject) parts.push(subject)
  if (style) parts.push(`${style} style`)
  if (mood) parts.push(`${mood} mood`)
  if (camera) parts.push(`${camera}`)
  if (lighting) parts.push(`${lighting} lighting`)
  if (time) parts.push(`${time}`)
  if (pace) parts.push(`${pace} pacing`)
  if (extra) parts.push(extra)
  return parts.join(", ")
}
