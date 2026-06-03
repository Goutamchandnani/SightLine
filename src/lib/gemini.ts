import type { Lead, ParsedEnquiry } from "../types/lead";
import { getDaysSince } from "./urgency";

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;

async function callGemini(systemPrompt: string, userPrompt: string): Promise<string> {
  const response = await fetch(GEMINI_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: "user", parts: [{ text: userPrompt }] }],
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err?.error?.message ?? `HTTP ${response.status}`);
  }

  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
}

export async function draftFollowUp(lead: Lead): Promise<string> {
  const systemPrompt = `You are a sales assistant for Steel Door Company, a premium bespoke steel door manufacturer based in the UK. Write in a warm, professional, non-pushy British tone. Address the customer by first name. Keep emails under 150 words. Do not invent details not provided. Sign off as "The SDC Team".`;

  const daysSince = getDaysSince(lead.lastContactDate);
  const userPrompt = `Write a follow-up email for this lead:
- Name: ${lead.name}
- Door type: ${lead.doorType}
- Pipeline stage: ${lead.stage}
- Days since last contact: ${daysSince}
- Notes: ${lead.notes ?? "None"}`;

  return callGemini(systemPrompt, userPrompt);
}

export async function parseEnquiry(rawText: string): Promise<ParsedEnquiry> {
  const systemPrompt = `You are a data extraction assistant for Steel Door Company. Extract structured information from customer enquiries. Respond ONLY with valid JSON matching this shape exactly — no preamble, no markdown fences:
{"doorType":"","glassPref":"","size":"","budget":"","timeline":"","urgencyScore":"Low|Medium|High","summary":""}`;

  const userPrompt = `Extract information from this customer enquiry:\n${rawText}`;

  const raw = await callGemini(systemPrompt, userPrompt);
  const cleaned = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(cleaned) as ParsedEnquiry;
}
