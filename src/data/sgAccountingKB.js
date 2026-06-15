// Singapore Accounting Knowledge Base — used for RAG in the Accounting Assistant
// Each chunk has keywords for retrieval and content injected into the AI prompt.

export const SG_ACCOUNTING_KB = [

  // ── GST ──────────────────────────────────────────────────────────
  {
    id: 'gst-rate',
    topic: 'GST',
    keywords: ['gst', 'goods and services tax', 'rate', '9%', 'output tax', 'taxable supply', 'tax invoice', 'iras s35'],
    title: 'GST Rate and Tax Invoice Requirements',
    content: `
GST standard rate: 9% effective 1 January 2024 (raised from 8% in 2023; 7% before 2023).
GST-registered businesses must charge output tax on all standard-rated taxable supplies.
A valid tax invoice (IRAS S35) must show: supplier's GST registration number, invoice date,
sequential invoice number, description of goods/services, total amount excluding GST, GST amount,
and total amount including GST. Invoices above S$1,000 require full tax invoice; below S$1,000
may use simplified tax invoice.
Journal for GST-inclusive receipt: Dr Bank/Receivable (gross), Cr Revenue (net = gross/1.09),
Cr GST Payable/Output Tax (gross - gross/1.09).
GST filing: quarterly or monthly via myTax Portal. Payment due one month after accounting period end.
`.trim(),
  },

  {
    id: 'gst-input',
    topic: 'GST',
    keywords: ['input tax', 'input gst', 'claimable', 'purchase', 'supplier invoice', 'blocked input tax'],
    title: 'GST Input Tax Claims',
    content: `
Input tax is GST paid on business purchases, claimable against output tax.
Conditions to claim: (1) GST-registered business, (2) goods/services used for taxable business purposes,
(3) hold valid tax invoice from GST-registered supplier.
Blocked input tax (not claimable): club membership, benefits for family members, motor cars (S-plated),
medical expenses unless obligatory under Work Injury Compensation Act, entertainment (unless for staff).
Journal for GST-inclusive payment to supplier: Dr Expense/Asset (net), Dr GST Receivable/Input Tax (GST portion), Cr Bank/Payable (gross).
`.trim(),
  },

  {
    id: 'gst-zero-exempt',
    topic: 'GST',
    keywords: ['zero rated', 'exempt', 'export', 'international services', 'financial services', 'residential'],
    title: 'Zero-Rated and Exempt Supplies',
    content: `
Zero-rated supplies (0% GST): export of goods, provision of international services (s21 GST Act).
Input tax on zero-rated supplies IS claimable.
Exempt supplies: financial services (lending, insurance, derivatives), sale or lease of residential property.
Input tax on exempt supplies is NOT claimable unless de minimis rule applies (residual input tax ≤S$400/month
and ≤5% of total input tax).
Partial exemption: businesses with mixed supplies must apportion input tax.
`.trim(),
  },

  // ── Corporate Tax ────────────────────────────────────────────────
  {
    id: 'corp-tax-rate',
    topic: 'Corporate Tax',
    keywords: ['corporate tax', 'income tax', '17%', 'partial exemption', 'start-up exemption', 'chargeable income'],
    title: 'Corporate Income Tax Rate and Exemptions',
    content: `
Singapore corporate tax headline rate: 17% on chargeable income.
Partial Tax Exemption (PTE) for all companies: first S$10,000 of chargeable income — 75% exempt;
next S$190,000 — 50% exempt. Maximum exemption S$102,500 per YA.
Start-Up Tax Exemption (SUTE) for new companies (first 3 YAs, qualifying criteria apply):
first S$100,000 — 75% exempt; next S$100,000 — 50% exempt. Maximum exemption S$125,000.
Investment holding companies and property developers do not qualify for SUTE.
No capital gains tax in Singapore. Dividends received from Singapore companies are tax-exempt (one-tier system).
Tax year: Year of Assessment (YA) is the year in which tax is assessed, based on preceding year's income.
`.trim(),
  },

  {
    id: 'capital-allowance',
    topic: 'Corporate Tax',
    keywords: ['capital allowance', 's14', 's19', 'writing down', 'plant machinery', 'accelerated', 'low value asset', 'depreciation tax'],
    title: 'Capital Allowances (S14, S19)',
    content: `
Capital allowances replace accounting depreciation for tax purposes.
S19 — Writing Down Allowance over useful life (1, 3, or 10 years at taxpayer's election).
S14C — accelerated 1-year write-off for automation equipment.
Low-value assets (cost ≤S$5,000 each, total ≤S$30,000 per YA): full write-off in year of purchase (S19A(10A)).
Note: accounting depreciation is NOT tax-deductible; add back in tax computation and claim capital allowance instead.
Start-up costs and pre-commencement expenses: generally not deductible unless specifically allowed.
Renovation costs (S14Q): deductible over 3 years.
`.trim(),
  },

  {
    id: 'deductible-expenses',
    topic: 'Corporate Tax',
    keywords: ['deductible', 'revenue expense', 'wholly exclusively', 's14(1)', 'non-deductible', 'add back'],
    title: 'Deductible vs Non-Deductible Expenses',
    content: `
General deduction rule (S14(1) ITA): expense must be incurred wholly and exclusively in the production of income.
Non-deductible items (add back to tax computation): capital expenditure, private/personal expenses,
provisions not yet crystallised, penalties and fines, GST if registered (claim input tax instead),
entertainment (unless wholly for business and no personal benefit).
Deductible: salaries and CPF (employer portion), rent, utilities, professional fees, interest on business loans,
bad debts written off (if previously included in income and not recoverable).
Accrued expenses are deductible when the liability is certain, even if unpaid at year-end.
`.trim(),
  },

  // ── CPF ─────────────────────────────────────────────────────────
  {
    id: 'cpf-rates',
    topic: 'CPF',
    keywords: ['cpf', 'central provident fund', 'employer contribution', 'employee contribution', 'ordinary wage', 'additional wage', 'ceiling'],
    title: 'CPF Contribution Rates and Ceilings',
    content: `
CPF applies to Singapore Citizens and Permanent Residents only.
Standard rates (age ≤55): employee 20%, employer 17%; total 37%.
Ordinary Wage (OW) ceiling: S$6,800/month (from 1 Sep 2023; rising to S$7,400 by 2026).
Additional Wage (AW) ceiling: S$102,000 minus total OW contributed in the year.
Reduced rates for older workers: age 55–60 (total 26%), 60–65 (16.5%), 65–70 (12.5%), >70 (7.5%).
CPF contributions are due by the 14th of the following month (electronic payment).
Journal for CPF payroll: Dr Salaries Expense (gross), Dr CPF — Employer Contribution Expense,
  Cr CPF Payable (employee + employer portions), Cr Salaries Payable (net take-home).
Employer CPF is a separate expense line — NOT deducted from employee's gross salary.
`.trim(),
  },

  {
    id: 'cpf-accounting',
    topic: 'CPF',
    keywords: ['cpf payable', 'cpf journal', 'payroll', 'salary accrual', 'medisave', 'sdf', 'sdl'],
    title: 'Payroll and CPF Journal Entries',
    content: `
Full payroll journal (monthly):
  Dr  Salaries and Wages Expense         (gross salary)
  Dr  Employer CPF Contribution Expense  (17% of OW up to ceiling)
  Dr  SDL Expense                        (Skills Development Levy — 0.25% of gross, min S$2, max S$11.25 per employee)
  Cr  CPF Payable                        (employee 20% + employer 17%)
  Cr  SDL Payable                        (0.25%)
  Cr  Salaries Payable / Bank            (net salary = gross – employee CPF 20%)

On payment of CPF to CPF Board:
  Dr  CPF Payable
  Cr  Bank

SDL is remitted together with CPF via CPF EZPay.
`.trim(),
  },

  // ── SFRS(I) 16 Leases ───────────────────────────────────────────
  {
    id: 'leases-sfrs16',
    topic: 'SFRS(I) 16 Leases',
    keywords: ['lease', 'right of use', 'rou', 'lease liability', 'operating lease', 'finance lease', 'sfrs 16', 'ifrs 16'],
    title: 'SFRS(I) 16 Lessee Accounting',
    content: `
SFRS(I) 16 effective for annual periods beginning on or after 1 January 2019.
Lessee: recognize Right-of-Use (ROU) asset and lease liability at lease commencement.
Lease liability = present value of future lease payments, discounted at implicit rate (or incremental borrowing rate).
ROU asset = lease liability + initial direct costs + prepaid lease payments – lease incentives received.
ROU asset is depreciated over shorter of lease term or useful life.
Interest on lease liability recognized using effective interest method.
Exemptions (can expense on straight-line): short-term leases (≤12 months) and low-value assets (≤US$5,000 when new).
Journal at commencement: Dr ROU Asset, Cr Lease Liability.
Monthly: Dr Depreciation (ROU / lease term), Cr Accumulated Depreciation; Dr Interest Expense, Cr Lease Liability; Dr Lease Liability, Cr Bank (cash payment).
`.trim(),
  },

  // ── SFRS(I) 15 Revenue ──────────────────────────────────────────
  {
    id: 'revenue-sfrs15',
    topic: 'SFRS(I) 15 Revenue',
    keywords: ['revenue', 'sfrs 15', 'ifrs 15', 'performance obligation', 'contract', 'recognition', 'deferred revenue', 'contract liability'],
    title: 'SFRS(I) 15 Revenue Recognition — 5-Step Model',
    content: `
5-step model:
Step 1: Identify the contract(s) with a customer.
Step 2: Identify the performance obligations (distinct goods or services).
Step 3: Determine the transaction price.
Step 4: Allocate transaction price to performance obligations.
Step 5: Recognize revenue when (or as) each performance obligation is satisfied.
Revenue recognized at a point in time when control transfers; over time if criteria met (e.g., services rendered continuously).
Contract liability (deferred revenue): Dr Bank/Receivable, Cr Contract Liability / Deferred Revenue.
Revenue recognized on satisfaction: Dr Contract Liability, Cr Revenue.
Variable consideration (rebates, refunds): constrained to amount highly probable of no reversal.
`.trim(),
  },

  // ── PPE — SFRS 16 ───────────────────────────────────────────────
  {
    id: 'ppe-sfrs16',
    topic: 'PPE',
    keywords: ['property plant equipment', 'ppe', 'fixed asset', 'capitalise', 'capitalise or expense', 'depreciation', 'useful life', 'revaluation', 'cost model'],
    title: 'PPE — SFRS 16 Recognition and Depreciation',
    content: `
Capitalize when: (1) probable future economic benefits, (2) cost reliably measurable.
Company policy sets capitalization threshold (typically S$1,000–S$5,000).
Below threshold: expense to P&L in period incurred.
Subsequent expenditure: capitalize if it increases future economic benefits beyond original assessment; otherwise expense.
Depreciation methods: straight-line (most common), diminishing balance, units of production.
Common useful lives: computers 3 years, office equipment 5 years, furniture/fittings 5–10 years, leasehold improvements over lease term.
Journal — purchase: Dr PPE, Cr Bank/Payable (plus input GST if applicable).
Journal — monthly depreciation: Dr Depreciation Expense, Cr Accumulated Depreciation.
Journal — disposal: Dr Bank (proceeds), Dr Accumulated Depreciation, Dr/Cr Gain or Loss on Disposal, Cr PPE (cost).
`.trim(),
  },

  // ── Provisions — SFRS 37 ────────────────────────────────────────
  {
    id: 'provisions-sfrs37',
    topic: 'SFRS 37 Provisions',
    keywords: ['provision', 'contingent liability', 'sfrs 37', 'obligation', 'probable', 'estimate', 'warranty', 'restructuring', 'onerous contract'],
    title: 'SFRS 37 — Provisions and Contingent Liabilities',
    content: `
Provision recognized when: (1) present obligation from past event, (2) probable outflow of economic benefits, (3) reliable estimate possible.
Measure at best estimate of expenditure to settle the obligation (discounted if material time value).
Contingent liability (possible obligation, or present obligation with uncertain outflow): disclose in notes only, do not recognize.
Common provisions: warranty claims, legal disputes, onerous contracts, restructuring.
Restructuring provision: only after detailed formal plan announced to those affected.
Journal — provision: Dr Expense, Cr Provision Liability.
Journal — settlement: Dr Provision Liability, Cr Bank.
Journal — reversal (no longer required): Dr Provision Liability, Cr P&L (Other Income).
`.trim(),
  },

  // ── Accruals and Prepayments ─────────────────────────────────────
  {
    id: 'accruals-prepayments',
    topic: 'Accruals and Prepayments',
    keywords: ['accrual', 'prepayment', 'prepaid', 'accrued expense', 'accrued income', 'matching principle', 'reverse accrual'],
    title: 'Accruals, Prepayments and Reversals',
    content: `
Accrued expense: expense incurred in current period, not yet invoiced or paid.
  Dr Expense, Cr Accrued Expenses (Liability).
  When invoice received: Dr Accrued Expenses, Cr Accounts Payable.
Reversal (next period): Dr Accrued Expenses, Cr Expense (reverses the accrual).
Prepaid expense: payment made in advance for future benefit.
  Dr Prepaid Expense (Asset), Cr Bank.
  Amortize as expense when benefit consumed: Dr Expense, Cr Prepaid Expense.
Accrued income: income earned but not yet invoiced.
  Dr Accrued Income (Asset), Cr Revenue.
Deferred income: cash received in advance of performance.
  Dr Bank, Cr Deferred Income (Liability); recognize revenue when earned.
Best practice: reverse prior-period accruals at start of next period to avoid double-counting.
`.trim(),
  },

  // ── Deferred Tax — SFRS 12 ──────────────────────────────────────
  {
    id: 'deferred-tax',
    topic: 'SFRS 12 Deferred Tax',
    keywords: ['deferred tax', 'dta', 'dtl', 'temporary difference', 'taxable temporary', 'deductible temporary', 'tax base', 'sfrs 12'],
    title: 'SFRS 12 — Deferred Tax',
    content: `
Deferred tax arises from temporary differences between accounting carrying amount and tax base.
Deferred Tax Liability (DTL): taxable temporary difference — asset carrying amount > tax base. Future tax payment.
  Dr Income Tax Expense, Cr Deferred Tax Liability.
Deferred Tax Asset (DTA): deductible temporary difference — asset carrying amount < tax base, or unused tax losses. Future tax saving.
  Dr Deferred Tax Asset, Cr Income Tax Expense.
DTA recognized only if probable that future taxable profit will be available.
Measured at tax rate expected when difference reverses (currently 17% for Singapore companies).
Common source of DTL: accounting depreciation faster than capital allowance.
Common source of DTA: provisions not yet tax-deductible, carry-forward tax losses.
`.trim(),
  },

  // ── Foreign Currency — SFRS 21 ──────────────────────────────────
  {
    id: 'foreign-currency',
    topic: 'SFRS 21 Foreign Currency',
    keywords: ['foreign currency', 'fx', 'exchange rate', 'monetary', 'translation', 'functional currency', 'transaction', 'exchange difference'],
    title: 'SFRS 21 — Foreign Currency Transactions',
    content: `
Initial recognition: translate at spot rate at transaction date.
Monetary items (cash, receivables, payables) at year-end: retranslate at closing rate.
Non-monetary items measured at historical cost: keep original transaction rate.
Exchange differences on monetary items: recognize in P&L (Other Income or Finance Cost).
Journal — USD invoice received (SGD functional):
  Dr Expense (USD × spot rate), Cr AP (USD × spot rate).
Year-end retranslation if unpaid:
  If SGD weakened: Dr Exchange Loss, Cr AP (difference).
  If SGD strengthened: Dr AP (difference), Cr Exchange Gain.
Cash flow hedges: exchange differences deferred in OCI until hedged item affects P&L.
`.trim(),
  },

  // ── Financial Instruments — SFRS(I) 9 ───────────────────────────
  {
    id: 'financial-instruments',
    topic: 'SFRS(I) 9 Financial Instruments',
    keywords: ['financial instrument', 'sfrs 9', 'ifrs 9', 'amortized cost', 'fvtpl', 'fvtoci', 'ecl', 'expected credit loss', 'impairment', 'receivable'],
    title: 'SFRS(I) 9 — Classification and Impairment',
    content: `
Classification of financial assets:
  Amortized cost: held to collect contractual cash flows (interest + principal); e.g., trade receivables, bank balances.
  FVTOCI: held to collect AND sell; fair value changes through OCI.
  FVTPL: all others; fair value changes through P&L.
Impairment — Expected Credit Loss (ECL) model:
  Stage 1: 12-month ECL (no significant increase in credit risk since origination).
  Stage 2: lifetime ECL (significant increase in credit risk).
  Stage 3: lifetime ECL, credit-impaired.
Simplified approach for trade receivables: always recognize lifetime ECL (provision matrix by aging bucket).
Journal — ECL provision: Dr Impairment Loss, Cr Loss Allowance.
Write-off when no reasonable expectation of recovery: Dr Loss Allowance, Cr Trade Receivable.
`.trim(),
  },

  // ── Intangible Assets — SFRS 38 ─────────────────────────────────
  {
    id: 'intangibles-sfrs38',
    topic: 'SFRS 38 Intangible Assets',
    keywords: ['intangible', 'sfrs 38', 'goodwill', 'research', 'development', 'r&d', 'amortization', 'brand', 'software', 'patent'],
    title: 'SFRS 38 — Intangible Assets',
    content: `
Recognize intangible asset when: identifiable, control over resource, probable future economic benefits, reliable cost.
Research phase: expense as incurred (Dr R&D Expense, Cr Bank).
Development phase: capitalize if 6 criteria met (technical feasibility, intention and ability to complete, probable economic benefits, adequate resources, ability to measure reliably).
Internally generated brands, customer lists, mastheads: cannot be recognized as intangible assets.
Finite useful life: amortize over useful life (Dr Amortization Expense, Cr Accumulated Amortization).
Indefinite useful life: no amortization; test for impairment annually (SFRS 36).
Software: internal-use software — expense in preliminary/post-implementation; capitalize in application development stage.
`.trim(),
  },

  // ── Impairment — SFRS 36 ────────────────────────────────────────
  {
    id: 'impairment-sfrs36',
    topic: 'SFRS 36 Impairment',
    keywords: ['impairment', 'sfrs 36', 'recoverable amount', 'value in use', 'fair value less cost', 'cash generating unit', 'cgu', 'write down'],
    title: 'SFRS 36 — Impairment of Assets',
    content: `
Test for impairment when indicator exists (external: market decline, competitor disruption; internal: obsolescence, worse performance than expected).
Goodwill and indefinite-life intangibles: annual impairment test regardless of indicators.
Recoverable amount = higher of (a) Fair Value Less Costs of Disposal and (b) Value in Use (PV of future cash flows).
If carrying amount > recoverable amount: impairment loss = difference.
Journal: Dr Impairment Loss (P&L), Cr Accumulated Impairment / Asset.
Cash-Generating Unit (CGU): smallest identifiable group of assets generating largely independent cash inflows.
Reversal of impairment (not for goodwill): Dr Accumulated Impairment, Cr Gain on Reversal (P&L), up to original carrying amount.
`.trim(),
  },

  // ── Security Deposit ─────────────────────────────────────────────
  {
    id: 'security-deposit',
    topic: 'Security Deposit',
    keywords: ['security deposit', 'refundable deposit', 'tenant deposit', 'landlord', 'rental deposit'],
    title: 'Accounting for Security Deposits',
    content: `
Security deposit received from tenant (landlord perspective):
  Dr Bank, Cr Security Deposit Liability (not income — refundable).
Security deposit paid to landlord (tenant perspective):
  Dr Security Deposit Asset (non-current if lease > 1 year), Cr Bank.
At lease end — refund: reverse the entries above.
Forfeiture (tenant breaks lease): Dr Security Deposit Liability, Cr Other Income (landlord); or Dr Forfeiture Loss, Cr Security Deposit Asset (tenant).
Under SFRS(I) 9, long-term deposits should be discounted to present value if material time value effect.
`.trim(),
  },

  // ── Intercompany / Related Party ─────────────────────────────────
  {
    id: 'intercompany',
    topic: 'Related Party and Transfer Pricing',
    keywords: ['intercompany', 'related party', 'transfer pricing', 'arm length', 'iras tp', 'group', 'elimination', 'management fee'],
    title: 'Intercompany Transactions and Transfer Pricing',
    content: `
All related-party transactions must be conducted at arm's length (market price) per IRAS Transfer Pricing Guidelines.
IRAS documentation requirement: entities with related-party transactions exceeding S$15M must maintain TP documentation.
Common intercompany transactions: management fees, interest on loans, shared services, sale of goods.
Management fee: charge at cost-plus or market rate; must be supported by actual services rendered.
Journal — intercompany loan interest: Dr Intercompany Interest Receivable (lender), Cr Interest Income; Dr Interest Expense (borrower), Cr Intercompany Interest Payable.
Consolidated accounts: eliminate all intercompany balances and transactions to avoid double-counting.
Surcharges (5% penalty) apply if IRAS makes TP adjustment for non-arm's-length transactions.
`.trim(),
  },
]

// ── Simple keyword retriever ─────────────────────────────────────
export function retrieveChunks(query, topN = 3) {
  const q = query.toLowerCase()
  const tokens = q.split(/\s+/).filter(t => t.length > 2)

  const scored = SG_ACCOUNTING_KB.map(chunk => {
    let score = 0
    const searchText = (chunk.title + ' ' + chunk.keywords.join(' ') + ' ' + chunk.content).toLowerCase()

    // Exact keyword matches (weighted higher)
    for (const kw of chunk.keywords) {
      if (q.includes(kw)) score += 3
    }
    // Token matches in full text
    for (const token of tokens) {
      const count = (searchText.match(new RegExp(token, 'g')) || []).length
      score += count * 0.5
    }
    // Topic match
    if (q.includes(chunk.topic.toLowerCase())) score += 2

    return { chunk, score }
  })

  return scored
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topN)
    .map(s => s.chunk)
}
