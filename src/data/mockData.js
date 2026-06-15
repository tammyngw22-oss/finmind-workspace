// ── Overview KPIs ────────────────────────────────────────────────
export const overviewKPIs = [
  { label: 'Monthly Revenue', value: '2,341,800', unit: 'S$', trend: +12.4, color: 'emerald' },
  { label: 'Expense Compliance', value: '94.2', unit: '%', trend: +2.1, color: 'emerald' },
  { label: 'Tax Savings Available', value: '16,800', unit: 'S$', trend: null, color: 'amber' },
  { label: 'Risk Alerts', value: '3', unit: '', trend: -1, color: 'red' },
]

export const pendingItems = [
  { id: 1, type: 'expense', title: 'Zhang Wei · Business Travel S$2,340', time: '10 min ago', status: 'pending', tag: 'Pending Approval' },
  { id: 2, type: 'risk', title: 'Overdue Receivables · Client A', time: '2 hours ago', status: 'danger', tag: 'Risk Alert' },
  { id: 3, type: 'expense', title: 'Li Ming · Entertainment Claim S$890', time: '3 hours ago', status: 'pending', tag: 'Pending Approval' },
]

export const revenueData = [
  { month: 'Jan', revenue: 1820000, expense: 1100000 },
  { month: 'Feb', revenue: 1650000, expense: 980000 },
  { month: 'Mar', revenue: 2100000, expense: 1250000 },
  { month: 'Apr', revenue: 1980000, expense: 1180000 },
  { month: 'May', revenue: 2080000, expense: 1310000 },
  { month: 'Jun', revenue: 2341800, expense: 1420000 },
]

// ── Expense & Compliance ─────────────────────────────────────────
export const expenseKPIs = [
  { label: 'Total Claims This Month', value: '23,400', unit: 'S$', trend: -8.2, color: 'emerald' },
  { label: 'Compliance Pass Rate', value: '94.2', unit: '%', trend: +2.1, color: 'emerald' },
  { label: 'Avg. Reimbursement Time', value: '2.1', unit: 'days', trend: -0.4, color: 'emerald' },
  { label: 'Pending Approvals', value: '7', unit: '', trend: null, color: 'amber' },
]

export const expenseList = [
  { id: 'E001', name: 'Zhang Wei', type: 'Business Travel', amount: 2340, date: '2026-06-14', status: 'pending', compliance: true },
  { id: 'E002', name: 'Li Ming', type: 'Client Entertainment', amount: 890, date: '2026-06-13', status: 'approved', compliance: true },
  { id: 'E003', name: 'Sarah Tan', type: 'Business Travel', amount: 5200, date: '2026-06-12', status: 'rejected', compliance: false, reason: 'Exceeds hotel cap by S$800' },
  { id: 'E004', name: 'David Lim', type: 'Office Supplies', amount: 360, date: '2026-06-11', status: 'paid', compliance: true },
  { id: 'E005', name: 'Chen Jing', type: 'Training & Development', amount: 3800, date: '2026-06-10', status: 'approved', compliance: true },
  { id: 'E006', name: 'Raj Kumar', type: 'Business Travel', amount: 4100, date: '2026-06-09', status: 'pending', compliance: true },
]

// 审批追踪数据
export const approvalTrails = {
  'E001': {
    claimTitle: 'Tokyo business trip — SQ637 economy return',
    description: 'Business Travel claim for Tokyo conference attendance',
    attachments: ['ticket_SQ637.pdf', 'conference_inv.pdf'],
    workflow: [
      { step: 1, name: 'Submit Claim', actor: 'Zhang Wei', time: '2026-06-14 09:23', status: 'completed' },
      { step: 2, name: 'Manager Review', actor: 'Tan Mei Ling (Line Manager)', time: '2026-06-14 11:45', status: 'completed', detail: 'Approved — business purpose verified' },
      { step: 3, name: 'Finance Approval', actor: 'Sarah Tan (Finance Lead)', time: null, status: 'pending' },
      { step: 4, name: 'Payment Processing', actor: 'System', time: null, status: 'waiting' },
    ],
  },
  'E002': {
    claimTitle: 'Client dinner with Acme Corp',
    description: 'Client entertainment claim — 3 pax at Restaurant Bella',
    attachments: ['tax_invoice_RB2026_089.jpg'],
    workflow: [
      { step: 1, name: 'Submit Claim', actor: 'Li Ming', time: '2026-06-13 14:05', status: 'completed' },
      { step: 2, name: 'Manager Review', actor: 'Tan Mei Ling (Line Manager)', time: '2026-06-13 16:30', status: 'completed', detail: 'Approved — business purpose verified' },
      { step: 3, name: 'Finance Approval', actor: 'Sarah Tan (Finance Lead)', time: '2026-06-14 09:15', status: 'completed', detail: 'Within per-pax limit, attendee list attached' },
      { step: 4, name: 'Payment Processing', actor: 'System', time: null, status: 'waiting' },
    ],
  },
  'E003': {
    claimTitle: 'Hotel accommodation — Shanghai',
    description: 'Business Travel — 3 nights at Pudong Grand Hotel',
    attachments: ['hotel_invoice_SH.pdf'],
    workflow: [
      { step: 1, name: 'Submit Claim', actor: 'Sarah Tan', time: '2026-06-12 11:42', status: 'completed' },
      { step: 2, name: 'Manager Review', actor: 'Tan Mei Ling (Line Manager)', time: '2026-06-12 15:20', status: 'completed', detail: 'Flagged for compliance review' },
      { step: 3, name: 'Finance Approval', actor: 'Sarah Tan (Finance Lead)', time: '2026-06-13 09:00', status: 'completed', detail: 'Rejected — Exceeds overseas hotel cap (S$400/night × 3 = S$1,200 vs claimed S$2,000)' },
    ],
  },
  'E004': {
    claimTitle: 'Office supplies — stationery batch',
    description: 'Monthly office supplies restock',
    attachments: ['receipt_chapter_0611.pdf'],
    workflow: [
      { step: 1, name: 'Submit Claim', actor: 'David Lim', time: '2026-06-11 10:15', status: 'completed' },
      { step: 2, name: 'Manager Review', actor: 'Tan Mei Ling (Line Manager)', time: '2026-06-11 11:30', status: 'completed', detail: 'Auto-approved (under S$500 threshold)' },
      { step: 3, name: 'Finance Approval', actor: 'Sarah Tan (Finance Lead)', time: '2026-06-11 14:00', status: 'completed' },
      { step: 4, name: 'Payment Processing', actor: 'System', time: '2026-06-12 09:00', status: 'completed', detail: 'Paid via PayNow — Ref: PAY-2026-0342' },
    ],
  },
  'E005': {
    claimTitle: 'Power BI advanced workshop',
    description: 'Training & Development — 2-day certified course',
    attachments: ['course_cert_inv.pdf', 'payment_slip.pdf'],
    workflow: [
      { step: 1, name: 'Submit Claim', actor: 'Chen Jing', time: '2026-06-10 08:45', status: 'completed' },
      { step: 2, name: 'Manager Review', actor: 'Tan Mei Ling (Line Manager)', time: '2026-06-10 10:20', status: 'completed', detail: 'Approved — pre-authorised training request TR-2026-089' },
      { step: 3, name: 'Finance Approval', actor: 'Sarah Tan (Finance Lead)', time: '2026-06-10 16:00', status: 'completed', detail: 'Within annual training budget allocation' },
      { step: 4, name: 'Payment Processing', actor: 'System', time: '2026-06-11 09:00', status: 'completed', detail: 'Paid — Ref: PAY-2026-0340' },
    ],
  },
  'E006': {
    claimTitle: 'Melbourne trip — TR888 economy return',
    description: 'Business Travel — client meeting at Melbourne office',
    attachments: ['ticket_TR888.pdf'],
    workflow: [
      { step: 1, name: 'Submit Claim', actor: 'Raj Kumar', time: '2026-06-09 13:30', status: 'completed' },
      { step: 2, name: 'Manager Review', actor: 'Tan Mei Ling (Line Manager)', time: '2026-06-10 09:15', status: 'completed', detail: 'Approved — pre-approved client visit' },
      { step: 3, name: 'Finance Approval', actor: 'Sarah Tan (Finance Lead)', time: null, status: 'pending' },
      { step: 4, name: 'Payment Processing', actor: 'System', time: null, status: 'waiting' },
    ],
  },
}

export const complianceRules = [
  { category: 'Hotel Accommodation', standard: 'Singapore ≤ S$250/night, Overseas ≤ S$400/night', violations: 2 },
  { category: 'Client Entertainment', standard: 'Per pax ≤ S$150, attendee list required', violations: 0 },
  { category: 'Transportation', standard: 'Economy class for flights < 4hrs, receipts required', violations: 1 },
  { category: 'Office Supplies', standard: 'Single purchase ≤ S$500 direct claim, above needs approval', violations: 0 },
]

export const expenseCategoryData = [
  { name: 'Business Travel', value: 12400, fill: '#10B981' },
  { name: 'Entertainment', value: 4200, fill: '#F59E0B' },
  { name: 'Office Supplies', value: 2100, fill: '#2563EB' },
  { name: 'Training', value: 3800, fill: '#8B5CF6' },
  { name: 'Others', value: 900, fill: '#94A3B8' },
]

// ── Accounting Copilot ───────────────────────────────────────────
export const accountingKPIs = [
  { label: 'Vouchers Processed', value: '342', unit: '', trend: +18, color: 'emerald' },
  { label: 'AI Accuracy Rate', value: '96.8', unit: '%', trend: +0.3, color: 'emerald' },
  { label: 'Tax Savings Identified', value: '16,800', unit: 'S$', trend: null, color: 'amber' },
  { label: 'Risk Flags', value: '3', unit: '', trend: -1, color: 'red' },
]

export const journalSuggestions = [
  {
    id: 1,
    description: 'Received payment from Client A S$530,000',
    entries: [
      { direction: 'Dr', account: 'Cash / Bank', amount: 530000 },
      { direction: 'Cr', account: 'Accounts Receivable', amount: 530000 },
    ],
    confidence: 98,
  },
]

export const taxAlerts = [
  { id: 1, level: 'danger', title: '3 vendor invoices expiring in 7 days', desc: 'Total amount S$8,400 — submit before deadline', action: 'Act Now' },
  { id: 2, level: 'warning', title: 'Purchase records 23% below monthly average', desc: 'Check if all purchase invoices have been captured', action: 'Review' },
  { id: 3, level: 'info', title: 'R&D Enhanced Deduction — estimated savings S$16,800', desc: 'Qualifying R&D expenditure eligible under IRAS scheme', action: 'Generate Report' },
]

export const monthlyVoucherData = [
  { month: 'Jan', count: 280, aiAccuracy: 95.2 },
  { month: 'Feb', count: 245, aiAccuracy: 95.8 },
  { month: 'Mar', count: 310, aiAccuracy: 96.1 },
  { month: 'Apr', count: 298, aiAccuracy: 96.4 },
  { month: 'May', count: 325, aiAccuracy: 96.6 },
  { month: 'Jun', count: 342, aiAccuracy: 96.8 },
]

// ── Executive Sandbox ────────────────────────────────────────────
export const executiveKPIs = [
  { label: 'Monthly Revenue', value: '2,341,800', unit: 'S$', trend: +12.4, color: 'emerald' },
  { label: 'Gross Margin', value: '38.6', unit: '%', trend: +1.2, color: 'emerald' },
  { label: 'Cash Runway', value: '127', unit: 'days', trend: -8, color: 'amber' },
  { label: 'Accounts Receivable', value: '680,000', unit: 'S$', trend: +5.3, color: 'red' },
]

export const cashFlowData = [
  { month: 'Jan', inflow: 1820000, outflow: 1100000, net: 720000 },
  { month: 'Feb', inflow: 1650000, outflow: 980000, net: 670000 },
  { month: 'Mar', inflow: 2100000, outflow: 1250000, net: 850000 },
  { month: 'Apr', inflow: 1980000, outflow: 1180000, net: 800000 },
  { month: 'May', inflow: 2080000, outflow: 1310000, net: 770000 },
  { month: 'Jun', inflow: 2341800, outflow: 1420000, net: 921800 },
  { month: 'Jul (F)', inflow: 2100000, outflow: 1380000, net: 720000 },
  { month: 'Aug (F)', inflow: 1950000, outflow: 1350000, net: 600000 },
  { month: 'Sep (F)', inflow: 2400000, outflow: 1500000, net: 900000 },
]

export const departmentCostData = [
  { dept: 'Sales', budget: 380000, actual: 412000, efficiency: 88 },
  { dept: 'Engineering', budget: 520000, actual: 498000, efficiency: 96 },
  { dept: 'Operations', budget: 280000, actual: 265000, efficiency: 94 },
  { dept: 'Admin', budget: 180000, actual: 195000, efficiency: 82 },
  { dept: 'Finance', budget: 120000, actual: 118000, efficiency: 98 },
]

export const scenarioDefaults = { revenueGrowth: 20, costReduction: 10, headcount: 85 }

// ── My Expenses (Employee Personal View) ─────────────────────────
export const myExpenseSummary = {
  monthlyBudget: 12000,
  totalSubmitted: 8640,
  totalReimbursed: 5300,
  totalPending: 2340,
  totalRejected: 1000,
}

export const myExpenseList = [
  { id: 'ME001', type: 'Business Travel', desc: 'Tokyo business trip — SQ637 economy return', amount: 890, date: '2026-06-14', status: 'pending', ref: 'BK-4TX9A2' },
  { id: 'ME002', type: 'Business Travel', desc: 'Tokyo — Shinjuku Granbell Hotel (4 nights)', amount: 1120, date: '2026-06-14', status: 'pending', ref: 'BK-4TX9A2' },
  { id: 'ME003', type: 'Client Entertainment', desc: 'Client dinner with Acme Corp (3 pax)', amount: 330, date: '2026-06-10', status: 'approved', ref: 'E-2026-103' },
  { id: 'ME004', type: 'Office Supplies', desc: 'Notebooks and stationery', amount: 45, date: '2026-06-08', status: 'paid', ref: 'E-2026-098' },
  { id: 'ME005', type: 'Training', desc: 'Advanced Excel & Power BI workshop', amount: 380, date: '2026-05-28', status: 'paid', ref: 'E-2026-087' },
  { id: 'ME006', type: 'Business Travel', desc: 'KL trip — MH608 economy return', amount: 310, date: '2026-05-20', status: 'paid', ref: 'E-2026-081' },
  { id: 'ME007', type: 'Business Travel', desc: 'KL — Traders Hotel KLCC (2 nights)', amount: 440, date: '2026-05-20', status: 'paid', ref: 'E-2026-081' },
  { id: 'ME008', type: 'Client Entertainment', desc: 'Team lunch with new client', amount: 125, date: '2026-05-15', status: 'rejected', ref: 'E-2026-074', reason: 'Missing attendee list' },
]

// ── Finance KPIs (Accountant View) ───────────────────────────────
export const financeKPIs = [
  { label: 'Pending Approvals', value: '2', unit: '', trend: null, color: 'amber', action: 'approval-queue' },
]

// ── Sarah Tan (Finance Lead, L8) — her own personal expenses ─────
export const myExpenseSummarySarah = {
  monthlyBudget: 25000,
  totalSubmitted: 11800,
  totalReimbursed: 8200,
  totalPending: 2400,
  totalRejected: 1200,
}

export const myExpenseListSarah = [
  { id: 'SE001', type: 'Business Travel', desc: 'HK audit visit — SQ862 Business return', amount: 3200, date: '2026-06-12', status: 'pending', ref: 'BK-9HK2F5' },
  { id: 'SE002', type: 'Business Travel', desc: 'HK — Island Shangri-La (2 nights)', amount: 2400, date: '2026-06-12', status: 'pending', ref: 'BK-9HK2F5' },
  { id: 'SE003', type: 'Client Entertainment', desc: 'Finance committee dinner (6 pax)', amount: 780, date: '2026-06-08', status: 'approved', ref: 'E-2026-241' },
  { id: 'SE004', type: 'Business Travel', desc: 'Singapore Accountancy Conference — SIA shuttle', amount: 180, date: '2026-05-28', status: 'paid', ref: 'E-2026-218' },
  { id: 'SE005', type: 'Business Travel', desc: 'KL offsite — MH608 Business return', amount: 890, date: '2026-05-15', status: 'paid', ref: 'BK-3KL7A9' },
  { id: 'SE006', type: 'Business Travel', desc: 'KL — Mandarin Oriental (2 nights)', amount: 1200, date: '2026-05-15', status: 'paid', ref: 'BK-3KL7A9' },
  { id: 'SE007', type: 'Training', desc: 'ISCA FRS 115 Revenue Recognition workshop', amount: 1200, date: '2026-05-08', status: 'rejected', ref: 'E-2026-196', reason: 'Exceeds training budget — requires HOD sign-off' },
]

// ── Employee B: Priya Nair (L6-L7, Senior Manager) ───────────────
export const myExpenseSummaryPriya = {
  monthlyBudget: 20000,
  totalSubmitted: 14350,
  totalReimbursed: 9800,
  totalPending: 3750,
  totalRejected: 800,
}

export const myExpenseListPriya = [
  { id: 'PE001', type: 'Business Travel', desc: 'London trip — SQ322 Business return', amount: 4200, date: '2026-06-10', status: 'pending', ref: 'BK-7LN3B1' },
  { id: 'PE002', type: 'Business Travel', desc: 'London — Marriott Mayfair (4 nights)', amount: 2800, date: '2026-06-10', status: 'pending', ref: 'BK-7LN3B1' },
  { id: 'PE003', type: 'Client Entertainment', desc: 'Client dinner with TechCorp UK (4 pax)', amount: 520, date: '2026-06-11', status: 'approved', ref: 'E-2026-209' },
  { id: 'PE004', type: 'Business Travel', desc: 'Paris trip — SQ344 Business return', amount: 3800, date: '2026-05-22', status: 'paid', ref: 'BK-5PR8C4' },
  { id: 'PE005', type: 'Business Travel', desc: 'Paris — Hilton Opera (3 nights)', amount: 1980, date: '2026-05-22', status: 'paid', ref: 'BK-5PR8C4' },
  { id: 'PE006', type: 'Training', desc: 'CFO Leadership Programme — INSEAD', amount: 850, date: '2026-05-15', status: 'paid', ref: 'E-2026-172' },
  { id: 'PE007', type: 'Client Entertainment', desc: 'Team dinner — BD quarterly close (8 pax)', amount: 800, date: '2026-05-08', status: 'rejected', ref: 'E-2026-158', reason: 'Exceeds per-pax limit without pre-approval' },
]

// ── Chatbot Responses ────────────────────────────────────────────
export const chatResponses = {
  expense: [
    'Per company policy, hotel accommodation in Singapore is capped at **S$250/night**, and overseas at **S$400/night**. Amounts above the cap require prior approval.',
    'Reimbursement process: Submit claim → Line manager approval (1 working day) → Finance review (1 working day) → Payment by 10th of following month.',
    'Client entertainment claims require: ① Original tax invoice ② Attendee list ③ Business purpose statement. Per-pax limit is **S$150**.',
  ],
  tax: [
    'You have **3 vendor invoices** expiring within 7 days, totalling S$8,400. Please submit before the deadline.',
    'R&D Enhanced Deduction: Qualifying R&D expenses can be deducted at **250%** under the IRAS scheme. Estimated tax savings this quarter: **S$16,800**.',
  ],
  revenue: [
    'June revenue is **S$2,341,800**, up 12.4% month-on-month. Key drivers: Product Line A (+18%) and new customer acquisitions (+S$280,000).',
    'Current cash runway is **127 days**. Watch accounts receivable (S$680,000) — 23% has been outstanding for more than 30 days.',
    'Gross margin is **38.6%**, up 1.2pp from last month, driven by procurement cost optimisation and product mix improvement.',
  ],
  default: [
    'Hi! I\'m the **FinMind AI Assistant**. I can help with expense policy queries, tax questions, financial data analysis, and accounting guidance. What do you need?',
    'Great question! Based on current data, I recommend focusing on: ① Expiring vendor invoices ② Overdue accounts receivable ③ Q3 cash flow forecast.',
    'I\'ve pulled the relevant financial data. For a deeper dive, switch to the **Executive Analytics** tab to explore the full dashboard.',
  ],
}
