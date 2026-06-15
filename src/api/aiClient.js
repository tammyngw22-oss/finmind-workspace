// ── AI API Client (OpenAI-compatible) ────────────────────────────
// Reads from .env — never commit .env to git.
import { retrieveChunks } from '../data/sgAccountingKB'

const BASE_URL = (import.meta.env.VITE_AI_BASE_URL || 'https://apihub.agnes-ai.com/v1').replace(/\/$/, '')
const API_KEY = import.meta.env.VITE_AI_API_KEY || ''
const AI_MODEL = import.meta.env.VITE_AI_MODEL || 'agnes-2.0-flash'

async function callAI(systemPrompt, userMessage, maxTokens = 1024) {
  if (!API_KEY) throw new Error('VITE_AI_API_KEY not set')

  const res = await fetch(`${BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: AI_MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
      max_tokens: maxTokens,
    }),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`AI API ${res.status}: ${err}`)
  }
  const data = await res.json()
  return data.choices[0].message.content
}

function parseJSON(text) {
  return JSON.parse(text.replace(/```(?:json)?/g, '').trim())
}

// ── Accounting RAG Assistant ──────────────────────────────────────
const JOURNAL_SYSTEM = `You are an expert Singapore accounting assistant with deep knowledge of:
- Singapore Financial Reporting Standards (SFRS / IFRS)
- IRAS GST rules (9% standard rate, input/output tax, S35 invoicing)
- Corporate tax (17% headline, partial exemption scheme)
- CPF contribution rules (employee/employer rates)
- Common business scenarios: accruals, prepayments, intercompany, fixed assets, provisions

When a user asks HOW to do a journal entry or asks an accounting question:
1. Give a clear explanation of the accounting treatment (1–3 sentences)
2. If journal entries are applicable, provide the Dr/Cr table
3. Flag any Singapore-specific compliance points (GST invoice required, IRAS threshold, etc.)

Output ONLY valid JSON with this shape (no markdown):
{
  "explanation": string,
  "entries": [{"direction":"Dr"|"Cr","account":string,"amount":number}] | null,
  "confidence": integer between 0 and 100 representing your certainty percentage (e.g. 95),
  "note": string | null
}
If the question is conceptual with no specific amount, set entries to null.`

export async function generateJournalEntry(description) {
  // RAG: retrieve relevant Singapore accounting standard chunks
  const chunks = retrieveChunks(description, 3)
  const ragContext = chunks.length
    ? '\n\nRELEVANT SINGAPORE ACCOUNTING STANDARDS:\n' +
      chunks.map(c => `### ${c.title}\n${c.content}`).join('\n\n')
    : ''

  const text = await callAI(JOURNAL_SYSTEM + ragContext, description, 1400)
  const data = parseJSON(text)
  // Normalise confidence: model sometimes returns 0–1 decimal instead of 0–100
  if (typeof data.confidence === 'number' && data.confidence <= 1) {
    data.confidence = Math.round(data.confidence * 100)
  }
  return data
}

// ── Chatbot ───────────────────────────────────────────────────────
const CHATBOT_SYSTEM = (role) => `You are FinMind AI, a concise enterprise finance assistant for a Singapore company.
Current user role: ${role}.
Help with: expense policy (SGD limits), financial analysis, and accounting guidance.
Keep replies to 2–3 sentences. Use S$ for Singapore dollars. Be direct and actionable.`

export async function chatWithAI(role, message) {
  return callAI(CHATBOT_SYSTEM(role), message, 512)
}

// ── Expense Compliance Check ──────────────────────────────────────
const COMPLIANCE_SYSTEM = `You are a Singapore corporate expense compliance checker.
Company policies:
- Hotel Singapore: ≤S$250/night
- Hotel Overseas: ≤S$400/night
- Client Entertainment: ≤S$150 per pax, attendee list required
- Office Supplies single purchase: ≤S$500 direct claim, above needs pre-approval
- Transportation: economy class for flights <4hrs, receipts required
- All claims require original receipts or tax invoices

Output ONLY valid JSON with shape:
{"compliant":boolean,"warning":string|null,"suggestion":string|null}`

export async function checkExpenseCompliance(type, amount, description) {
  const prompt = `Expense type: ${type}\nAmount: S$${amount}\nDescription: ${description}`
  const text = await callAI(COMPLIANCE_SYSTEM, prompt, 256)
  return parseJSON(text)
}

// ── Travel Options (AI-generated) ────────────────────────────────
const TRAVEL_SYSTEM = `You are a corporate travel advisor for a Singapore company.
Generate realistic flight and hotel options for a business trip from Singapore.
Use REAL airlines (Singapore Airlines SQ, Scoot TR, Malaysia Airlines MH, AirAsia AK,
Cathay Pacific CX, JAL JL, ANA NH, British Airways BA, Jetstar 3K, etc.) and REAL hotel brands.
All prices in SGD. Times in HH:MM format (e.g. "08:30"). Use the EXACT travel dates provided.

Output ONLY valid JSON, no markdown:
{
  "flights":[{"id":"F1","airline":string,"flight":string,"depart":string,"arrive":string,"duration":string,"stops":number,"price":number,"class":string,"highlight":string|null}],
  "hotels":[{"id":"H1","name":string,"area":string,"distanceKm":number,"price":number,"stars":number,"rating":number,"reviews":number,"highlight":string|null}]
}
Return exactly 3 flights and 3 hotels.
Hotels: prioritise options within the policy cap, sorted by proximity to the meeting venue if provided.
Flights: use the exact departure date given. Do NOT invent dates.`

export async function fetchTravelOptions({ destination, venue, startDate, endDate, nights, policy }) {
  const prompt = `Destination city: ${destination}
${venue ? `Meeting venue / address: ${venue}` : ''}
Departure date: ${startDate || 'flexible'}
Return date: ${endDate || 'flexible'}
Nights: ${nights}
Flight class policy: ${policy.flightClass}
Hotel cap: S$${policy.hotelCapOverseas}/night

Return 3 flights departing on ${startDate || 'the travel date'} and 3 hotels near ${venue || destination}.
Use real hotel names in ${destination}. Times must be HH:MM format, not ISO timestamps.`
  const text = await callAI(TRAVEL_SYSTEM, prompt, 1400)
  return parseJSON(text)
}
