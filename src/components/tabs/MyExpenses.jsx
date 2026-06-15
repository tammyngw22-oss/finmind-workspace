import { useState, useRef, useEffect } from 'react'
import {
  myExpenseSummary, myExpenseList,
  myExpenseSummarySarah, myExpenseListSarah,
} from '../../data/mockData'
import TravelBooking from '../TravelBooking'
import {
  CheckCircle, XCircle, Clock, Plane, Sparkles,
  Receipt, AlertTriangle, Upload, CreditCard, Loader2,
} from 'lucide-react'
import { checkExpenseCompliance } from '../../api/aiClient'

const ROLE_DATA = {
  employee: { summary: myExpenseSummary, expenses: myExpenseList },
  accountant: { summary: myExpenseSummarySarah, expenses: myExpenseListSarah },
}

const statusMap = {
  pending: { label: 'Pending', bg: 'bg-amber-50', text: 'text-amber-700', icon: Clock },
  approved: { label: 'Approved', bg: 'bg-blue-50', text: 'text-blue-700', icon: CheckCircle },
  paid: { label: 'Paid', bg: 'bg-emerald-50', text: 'text-emerald-700', icon: CheckCircle },
  rejected: { label: 'Rejected', bg: 'bg-red-50', text: 'text-red-600', icon: XCircle },
}

const employeePolicies = [
  { category: 'Hotel — Singapore', limit: 'S$250/night', icon: '🏨' },
  { category: 'Hotel — Overseas', limit: 'S$400/night', icon: '🌏' },
  { category: 'Entertainment', limit: 'S$150/pax + attendee list', icon: '🍽️' },
  { category: 'Flight Class', limit: 'Economy for flights < 4 hrs', icon: '✈️' },
  { category: 'Receipts', limit: 'Required for all claims', icon: '📄' },
]

function BudgetMeter({ s }) {
  const paidPct = Math.min((s.totalReimbursed / s.monthlyBudget) * 100, 100)
  const pendPct = Math.min((s.totalPending / s.monthlyBudget) * 100, 100 - paidPct)

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-800">My Monthly Budget</h3>
          <p className="text-xs text-slate-400 mt-0.5">June 2026 · Resets July 1</p>
        </div>
        <span className="text-xs bg-slate-100 text-slate-500 px-2 py-1 rounded-full font-medium">
          S${s.totalSubmitted.toLocaleString()} / S${s.monthlyBudget.toLocaleString()}
        </span>
      </div>

      <div className="relative h-3 bg-slate-100 rounded-full overflow-hidden mb-4">
        <div className="absolute left-0 top-0 h-full bg-emerald-400 rounded-full" style={{ width: `${paidPct}%` }} />
        <div className="absolute top-0 h-full bg-amber-300 rounded-full" style={{ left: `${paidPct}%`, width: `${pendPct}%` }} />
      </div>

      <div className="grid grid-cols-4 gap-2 text-center">
        {[
          { label: 'Reimbursed', value: s.totalReimbursed, color: 'text-emerald-600', dot: 'bg-emerald-400' },
          { label: 'Pending', value: s.totalPending, color: 'text-amber-600', dot: 'bg-amber-300' },
          { label: 'Rejected', value: s.totalRejected, color: 'text-red-500', dot: 'bg-red-300' },
          { label: 'Remaining', value: s.monthlyBudget - s.totalSubmitted, color: 'text-slate-500', dot: 'bg-slate-200' },
        ].map(({ label, value, color, dot }) => (
          <div key={label}>
            <div className="flex items-center justify-center gap-1 mb-0.5">
              <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
              <span className="text-xs text-slate-400">{label}</span>
            </div>
            <p className={`text-sm font-bold ${color}`}>S${value.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function QuickClaimForm({ onNewClaim }) {
  const [type, setType] = useState('Office Supplies')
  const [amount, setAmount] = useState('')
  const [desc, setDesc] = useState('')
  const [warning, setWarning] = useState(null)
  const [aiResult, setAiResult] = useState(null)
  const [checking, setChecking] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [receiptFile, setReceiptFile] = useState(null)
  const [dragOver, setDragOver] = useState(false)
  const fileInputRef = useRef(null)

  const handleSubmit = async () => {
    if (!amount || !desc) return
    setChecking(true)
    setAiResult(null)
    setWarning(null)
    try {
      const result = await checkExpenseCompliance(type, amount, desc)
      setAiResult(result)
      if (result.compliant) {
        pushClaim()
      } else {
        setWarning(result.warning || 'Compliance issue detected — please review.')
      }
    } catch {
      // API unavailable — submit anyway
      pushClaim()
    } finally {
      setChecking(false)
    }
  }

  const pushClaim = () => {
    const today = new Date().toISOString().slice(0, 10)
    const ref = 'Q-' + Date.now().toString().slice(-6)
    onNewClaim?.({
      id: ref,
      type,
      desc,
      amount: Number(amount),
      date: today,
      status: 'pending',
      ref,
    })
    setSubmitted(true)
  }

  if (submitted) return (
    <div className="flex flex-col items-center justify-center py-6 fade-in">
      <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center mb-2">
        <CheckCircle size={20} className="text-emerald-500" />
      </div>
      <p className="text-sm font-semibold text-slate-700">Claim submitted</p>
      <p className="text-xs text-slate-400 mt-0.5">Est. approval in 1 working day</p>
      <button onClick={() => { setSubmitted(false); setAmount(''); setDesc('') }}
        className="text-xs text-emerald-600 font-medium mt-3 hover:underline">Submit another</button>
    </div>
  )

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-xs font-medium text-slate-500 mb-1 block">Type</label>
          <select value={type} onChange={e => { setType(e.target.value); setAiResult(null); setWarning(null) }}
            className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-300">
            {['Office Supplies', 'Client Entertainment', 'Transport'].map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-medium text-slate-500 mb-1 block">Amount (S$)</label>
          <input type="number" value={amount} placeholder="0.00"
            onChange={e => { setAmount(e.target.value); setAiResult(null); setWarning(null) }}
            className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
        </div>
      </div>
      <div>
        <label className="text-xs font-medium text-slate-500 mb-1 block">Description</label>
        <input type="text" value={desc} onChange={e => setDesc(e.target.value)}
          placeholder="e.g. Client lunch with Acme Corp (2 pax)"
          className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
      </div>
      {warning && (
        <div className="flex items-start gap-2 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">
          <AlertTriangle size={13} className="text-amber-500 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-700">{warning}</p>
        </div>
      )}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,application/pdf"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) {
            if (file.size > 5 * 1024 * 1024) {
              setWarning('File too large. Max 5MB allowed.')
              return
            }
            setReceiptFile(file)
            setWarning(null)
          }
        }}
        className="hidden"
      />
      <div
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          const file = e.dataTransfer.files?.[0]
          if (file) {
            if (file.size > 5 * 1024 * 1024) {
              setWarning('File too large. Max 5MB allowed.')
              return
            }
            setReceiptFile(file)
            setWarning(null)
          }
        }}
        className={`border-2 border-dashed rounded-lg p-3 text-center transition-colors cursor-pointer ${receiptFile
          ? 'border-emerald-300 bg-emerald-50'
          : dragOver
            ? 'border-emerald-400 bg-emerald-50'
            : 'border-slate-200 hover:border-emerald-300'
          }`}
      >
        {receiptFile ? (
          <div className="flex items-center justify-center gap-2">
            <CheckCircle size={15} className="text-emerald-500" />
            <span className="text-xs text-emerald-700 font-medium">{receiptFile.name}</span>
            <span className="text-xs text-emerald-500">({(receiptFile.size / 1024).toFixed(0)}KB)</span>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <Upload size={15} className="text-slate-300 mb-0.5" />
            <p className="text-xs text-slate-400">Upload receipt (JPG / PDF)</p>
            <p className="text-[10px] text-slate-300 mt-0.5">or drag & drop here</p>
          </div>
        )}
      </div>
      {aiResult?.suggestion && !aiResult.compliant && (
        <div className="flex items-start gap-2 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2">
          <Sparkles size={12} className="text-blue-400 shrink-0 mt-0.5" />
          <p className="text-xs text-blue-700">{aiResult.suggestion}</p>
        </div>
      )}
      <button onClick={handleSubmit} disabled={!amount || !desc || checking}
        className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-100 disabled:text-slate-400 text-white text-sm font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2">
        {checking
          ? <><Loader2 size={14} className="animate-spin" /> AI checking compliance…</>
          : 'Submit Claim'}
      </button>
    </div>
  )
}

const ROLE_NAMES = { employee: 'David Lim', accountant: 'Sarah Tan' }

export default function MyExpenses({ activeRole = 'employee', onNewExpense }) {
  const [showTravel, setShowTravel] = useState(false)
  const [activeFilter, setActiveFilter] = useState('all')

  const roleData = ROLE_DATA[activeRole] || ROLE_DATA.employee
  const { summary } = roleData
  const [expenses, setExpenses] = useState(roleData.expenses)

  // Reset list when role changes
  const prevRole = useRef(activeRole)
  if (prevRole.current !== activeRole) {
    prevRole.current = activeRole
    setExpenses((ROLE_DATA[activeRole] || ROLE_DATA.employee).expenses)
  }

  const handleNewClaim = (claim) => {
    setExpenses(prev => [claim, ...prev])
    // Also push to the shared finance queue with auto-approved manager step
    onNewExpense?.(claim, ROLE_NAMES[activeRole] || 'Employee')
  }

  const filtered = activeFilter === 'all'
    ? expenses
    : expenses.filter(e => e.status === activeFilter)

  return (
    <div className="space-y-6 fade-in">
      {showTravel && <TravelBooking onClose={() => setShowTravel(false)} />}

      {/* Travel booking CTA */}
      <div className="bg-gradient-to-r from-blue-50 to-emerald-50 border border-emerald-100 rounded-xl p-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shrink-0">
            <Plane size={20} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800">Book Business Travel</p>
            <p className="text-xs text-slate-500 mt-0.5">
              AI finds policy-compliant flights & hotels · Confirms booking · Auto-files expense report
            </p>
          </div>
        </div>
        <button onClick={() => setShowTravel(true)}
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors shrink-0 ml-4">
          <Sparkles size={14} />
          Start
        </button>
      </div>

      {/* Budget meter */}
      <BudgetMeter s={summary} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick claim */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <Receipt size={15} className="text-slate-500" />
            <h3 className="text-sm font-semibold text-slate-800">Submit Other Expense</h3>
          </div>
          <QuickClaimForm onNewClaim={handleNewClaim} />
        </div>

        {/* My claims list */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-slate-800">My Claims</h3>
              <div className="flex gap-1">
                {['all', 'pending', 'paid', 'rejected'].map(f => (
                  <button key={f} onClick={() => setActiveFilter(f)}
                    className={`text-xs px-2.5 py-0.5 rounded-full transition-colors ${activeFilter === f ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <span className="text-xs text-slate-400">{filtered.length} records</span>
          </div>

          <div className="divide-y divide-slate-50">
            {filtered.map(item => {
              const s = statusMap[item.status]
              const StatusIcon = s.icon
              return (
                <div key={item.id} className="px-5 py-3.5 flex items-center gap-3 hover:bg-slate-50 transition-colors">
                  <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                    {item.type === 'Business Travel'
                      ? <Plane size={13} className="text-blue-400" />
                      : <CreditCard size={13} className="text-slate-400" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-700 truncate">{item.desc}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-slate-400">{item.date}</span>
                      <span className="text-xs text-slate-300">·</span>
                      <span className="text-xs font-mono text-slate-400">{item.ref}</span>
                    </div>
                    {item.reason && (
                      <p className="text-xs text-red-500 mt-0.5 flex items-center gap-1">
                        <AlertTriangle size={10} />{item.reason}
                      </p>
                    )}
                  </div>
                  <span className="text-sm font-semibold text-slate-700 shrink-0">S${item.amount.toLocaleString()}</span>
                  <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full ${s.bg} shrink-0`}>
                    <StatusIcon size={11} className={s.text} />
                    <span className={`text-xs font-medium ${s.text}`}>{s.label}</span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Running totals */}
          <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 grid grid-cols-3 gap-2 text-center">
            <div>
              <p className="text-xs text-slate-400">Total Submitted</p>
              <p className="text-sm font-bold text-slate-700">S${summary.totalSubmitted.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Reimbursed</p>
              <p className="text-sm font-bold text-emerald-600">S${summary.totalReimbursed.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Outstanding</p>
              <p className="text-sm font-bold text-amber-600">
                S${(summary.totalSubmitted - summary.totalReimbursed - summary.totalRejected).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Policy Quick Reference */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card">
        <h3 className="text-sm font-semibold text-slate-800 mb-3">Policy Quick Reference</h3>
        <div className="space-y-2">
          {employeePolicies.map((p, i) => (
            <div key={i} className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg">
              <div className="flex items-center gap-2">
                <span className="text-base">{p.icon}</span>
                <span className="text-xs font-medium text-slate-700">{p.category}</span>
              </div>
              <span className="text-xs text-emerald-600 font-medium">{p.limit}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
