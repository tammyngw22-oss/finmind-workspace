# FinMind Workspace

> AI-powered enterprise finance platform for Singapore businesses — built at NTU Hackathon 2026 using Agnes AI.

---

## Overview

**FinMind Workspace** unifies business travel booking, expense claim submission, and accounting compliance into a single AI-native workspace. It eliminates the fragmented workflows that plague Singapore finance teams — travel booked on consumer apps, claims filed manually, accounting queries handled over email.

Two role-based views:
- **Employee (David Lim)** — book travel, submit and track expense claims
- **Finance Lead (Sarah Tan)** — review approval queue, action claims, query Singapore accounting standards

---

## Features

### ✈️ AI Travel Booking
- Describe your trip (destination, dates, meeting venue)
- Agnes AI generates policy-compliant flight and hotel options sorted by proximity to the venue
- Amadeus for Developers API integration for live flight/hotel data (AI fallback when not configured)
- Booking auto-files an expense report and enters the approval workflow

### 🧾 Expense Management
- Submit claims (Office Supplies, Client Entertainment, Transport) with AI compliance check before submission
- Real-time policy gate — blocks non-compliant claims with a specific warning and suggestion
- Claims automatically flow through a 4-step approval chain: Submit → Manager Review → Finance Approval → Payment
- Full audit trail with attachments, timestamps, and workflow history

### ✅ Finance Approval Queue
- Finance Lead sees all pending claims in one queue
- Expandable detail panel: claim info, attachments, full workflow timeline
- One-click Approve / Reject with Singapore timezone timestamp
- Rejected steps rendered in red; approved in green — visually distinct

### 📚 Accounting Assistant (RAG)
- Ask any accounting question in natural language
- **RAG pipeline**: retrieves relevant chunks from a local Singapore accounting knowledge base (20 topics) before each query
- Knowledge base covers: SFRS(I) 15/16, GST 9%, CPF contribution rules, IRAS capital allowances, deferred tax, foreign currency, ECL impairment, and more
- Returns: plain-language explanation + Dr/Cr journal entry table + Singapore-specific compliance note
- **Confirm & Post** — posts entry to an in-session general ledger log with reference number and SGT timestamp
- **Edit** — inline editing of account names and amounts before posting

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite |
| Styling | Tailwind CSS v3 |
| Charts | Recharts |
| AI | Agnes AI (`agnes-2.0-flash`) via OpenAI-compatible API |
| Travel Data | Amadeus for Developers API (test environment) |
| Icons | Lucide React |

---

## Singapore Compliance Coverage

The accounting knowledge base covers:

- **GST** — 9% rate, tax invoice S35 requirements, input/output tax, zero-rated and exempt supplies
- **Corporate Tax** — 17% headline rate, partial tax exemption, start-up exemption, S14/S19 capital allowances
- **CPF** — contribution rates by age, ordinary/additional wage ceilings, full payroll journal entries
- **SFRS(I) 16** — right-of-use asset and lease liability accounting
- **SFRS(I) 15** — 5-step revenue recognition model
- **SFRS 37** — provisions and contingent liabilities
- **SFRS 12** — deferred tax assets and liabilities
- **SFRS 21** — foreign currency transactions
- **SFRS(I) 9** — ECL impairment, trade receivable provisioning
- **SFRS 38** — intangible assets, R&D capitalisation rules
- **SFRS 36** — impairment testing and CGU

---

## Getting Started

```bash
# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Add your Agnes AI API key and (optional) Amadeus credentials

# Run development server
npm run dev
```

### Environment Variables

```
VITE_AI_API_KEY=your_agnes_ai_key
VITE_AI_BASE_URL=https://apihub.agnes-ai.com/v1/
VITE_AI_MODEL=agnes-2.0-flash

# Optional — enables live flight/hotel data
VITE_AMADEUS_CLIENT_ID=your_amadeus_client_id
VITE_AMADEUS_CLIENT_SECRET=your_amadeus_client_secret
```

---

## Demo Roles

Switch roles using the avatar dropdown in the top-right corner.

| Role | Name | Access |
|---|---|---|
| Employee | David Lim (L4–L5) | My Expenses, Travel Booking |
| Finance Lead | Sarah Tan (L8) | My Expenses, Finance & Compliance, Accounting Assistant |

---

## Built With

[Agnes AI](https://agnes-ai.com) · [Amadeus for Developers](https://developers.amadeus.com) · NTU Hackathon 2026
