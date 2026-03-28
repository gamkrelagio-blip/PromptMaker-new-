import Anthropic from "@anthropic-ai/sdk"
import { NextRequest, NextResponse } from "next/server"

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { subject, style, mood, camera, lighting, time, pace, extra } = body

    const context = [
      subject && `Subject: ${subject}`,
      style && `Style: ${style}`,
      mood && `Mood: ${mood}`,
      camera && `Camera: ${camera}`,
      lighting && `Lighting: ${lighting}`,
      time && `Time: ${time}`,
      pace && `Pace: ${pace}`,
      extra && `Extra: ${extra}`
    ].filter(Boolean).join("\n")

    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 300,
      messages: [
        {
          role: "user",
          content: `You are an expert at writing video generation prompts for Higsfield.ai.
Based on these inputs, write ONE highly optimized, vivid video prompt (max 150 words).
The prompt should be cinematic, descriptive and work great for AI video generation.
Only return the prompt itself, nothing else.

Current inputs:
${context || "No inputs yet - create a stunning cinematic prompt"}`
        }
      ]
    })

    const text = message.content[0].type === "text" ? message.content[0].text : ""
    return NextResponse.json({ prompt: text })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: "Failed to generate suggestion" }, { status: 500 })
  }
}
