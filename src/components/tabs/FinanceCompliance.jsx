import { useState, useRef } from 'react'
import {
  financeKPIs,
  journalSuggestions,
} from '../../data/mockData'
import { generateJournalEntry } from '../../api/aiClient'
import KPICard from '../KPICard'
import {
  CheckCircle, XCircle, Clock, DollarSign, ShieldCheck, AlertTriangle,
  ChevronRight, FileText, Sparkles, TrendingUp, Zap, Info, ThumbsUp, ThumbsDown,
  ChevronDown, ChevronUp, Paperclip, Calendar, User, Hash
} from 'lucide-react'
import {
  ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Legend,
  ResponsiveContainer, Tooltip
} from 'recharts'

const financeIcons = [AlertTriangle]

const statusMap = {
  pending: { label: 'Pending', bg: 'bg-amber-50', text: 'text-amber-700', icon: Clock },
  approved: { label: 'Approved', bg: 'bg-emerald-50', text: 'text-emerald-700', icon: CheckCircle },
  rejected: { label: 'Rejected', bg: 'bg-red-50', text: 'text-red-600', icon: XCircle },
  paid: { label: 'Paid', bg: 'bg-blue-50', text: 'text-blue-600', icon: CheckCircle },
}


const JOURNAL_PRESETS = [
  'Client paid S$530,000 invoice incl. 9% GST',
  'Paid supplier S$280,000 incl. input GST',
  'Accrued staff salaries S$1,200,000 with CPF',
  'Purchased equipment S$80,000, capitalise or expense?',
  'Received security deposit S$50,000 from tenant',
  'How to reverse an accrual from last month?',
]

const aiResponses = {
  'Received S$530,000 from client': {
    entries: [
      { direction: 'Dr', account: 'Cash / Bank', amount: 530000 },
      { direction: 'Cr', account: 'Accounts Receivable', amount: 530000 },
    ],
    confidence: 98,
    note: 'Payment received in full. Please confirm bank deposit matches this amount.',
  },
  'Paid supplier S$280,000': {
    entries: [
      { direction: 'Dr', account: 'Accounts Payable', amount: 280000 },
      { direction: 'Cr', account: 'Cash / Bank', amount: 280000 },
    ],
    confidence: 95,
    note: 'Supplier payment processed. Ensure invoice reference is attached.',
  },
  'Accrued staff salaries S$1,200,000': {
    entries: [
      { direction: 'Dr', account: 'Staff Costs — Sales', amount: 480000 },
      { direction: 'Dr', account: 'Staff Costs — G&A', amount: 720000 },
      { direction: 'Cr', account: 'Accrued Salaries Payable', amount: 1200000 },
    ],
    confidence: 97,
    note: 'Split 40% Sales / 60% G&A based on headcount. Adjust ratio if needed.',
  },
  'Purchased office equipment S$80,000, invoice received': {
    entries: [
      { direction: 'Dr', account: 'Property, Plant & Equipment', amount: 80000 },
      { direction: 'Cr', account: 'Cash / Bank', amount: 80000 },
    ],
    confidence: 96,
    note: 'Capitalised as PPE (>S$1,000 threshold). Recommended useful life: 3 years straight-line.',
  },
}

function JournalAssistant() {
  const [input, setInput] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [editEntries, setEditEntries] = useState([])
  const [posted, setPosted] = useState(null) // { description, entries, ref, time }
  const [postedLog, setPostedLog] = useState([])

  const handleGenerate = async (text) => {
    const query = text || input
    if (!query.trim()) return
    setInput(query)
    setLoading(true)
    setResult(null)
    setPosted(null)
    setEditMode(false)
    try {
      const data = await generateJournalEntry(query)
      setResult(data)
      setEditEntries(data.entries ? data.entries.map(e => ({ ...e })) : [])
    } catch {
      const fallback = aiResponses[query] || {
        entries: journalSuggestions[0].entries,
        confidence: 92,
        note: 'AI-generated entry based on your description. Please review before posting.',
      }
      setResult(fallback)
      setEditEntries(fallback.entries ? fallback.entries.map(e => ({ ...e })) : [])
    } finally {
      setLoading(false)
    }
  }

  const handlePost = () => {
    const ref = 'JE-' + Date.now().toString().slice(-6)
    const entry = {
      description: input,
      entries: editMode ? editEntries : result.entries,
      ref,
      time: new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Singapore' }).replace('T', ' ').slice(0, 16),
    }
    setPostedLog(prev => [entry, ...prev])
    setPosted(entry)
    setResult(null)
    setInput('')
    setEditMode(false)
  }

  const activeEntries = editMode ? editEntries : result?.entries

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleGenerate()}
          placeholder="Describe the transaction, e.g. Received S$530K from client..."
          className="flex-1 text-sm border border-slate-200 rounded-lg px-3 py-2.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
        <button onClick={() => handleGenerate()} disabled={loading || !input.trim()}
          className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-100 disabled:text-slate-400 text-white text-sm font-medium px-4 rounded-lg transition-colors">
          <Zap size={14} />
          Generate
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {JOURNAL_PRESETS.map(p => (
          <button key={p} onClick={() => handleGenerate(p)}
            className="text-xs bg-slate-100 hover:bg-emerald-50 hover:text-emerald-600 text-slate-500 px-2.5 py-1 rounded-full transition-colors">
            {p}
          </button>
        ))}
      </div>

      {loading && (
        <div className="flex items-center gap-3 bg-slate-50 rounded-lg p-4">
          <div className="flex gap-1">
            <span className="w-2 h-2 bg-emerald-400 rounded-full dot-1" />
            <span className="w-2 h-2 bg-emerald-400 rounded-full dot-2" />
            <span className="w-2 h-2 bg-emerald-400 rounded-full dot-3" />
          </div>
          <span className="text-xs text-slate-400">AI is analysing and generating journal entries...</span>
        </div>
      )}

      {/* Posted success state */}
      {posted && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 slide-up space-y-2">
          <div className="flex items-center gap-2">
            <CheckCircle size={15} className="text-emerald-500" />
            <span className="text-xs font-semibold text-emerald-700">Posted to General Ledger</span>
            <span className="ml-auto text-xs font-mono text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded">{posted.ref}</span>
          </div>
          <p className="text-xs text-emerald-700 pl-5">{posted.description}</p>
          <p className="text-[10px] text-emerald-500 pl-5">{posted.time} SGT</p>
          <button onClick={() => setPosted(null)}
            className="ml-5 text-xs text-emerald-600 font-medium hover:underline">New entry</button>
        </div>
      )}

      {result && (
        <div className="bg-slate-50 rounded-lg p-4 slide-up space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-emerald-500" />
              <span className="text-xs font-semibold text-slate-700">AI Accounting Assistant</span>
            </div>
            <span className="text-xs bg-emerald-100 text-emerald-700 font-medium px-2 py-0.5 rounded-full">
              Confidence {result.confidence}%
            </span>
          </div>

          {/* Explanation — always shown */}
          {result.explanation && (
            <p className="text-xs text-slate-600 leading-relaxed border-l-2 border-emerald-300 pl-3">
              {result.explanation}
            </p>
          )}

          {/* Dr/Cr table — editable when editMode, read-only otherwise */}
          {activeEntries && activeEntries.length > 0 && (
            <div>
              <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide mb-2">Journal Entry</p>
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-200">
                    <th className="text-left pb-1.5 font-medium w-10">Dir.</th>
                    <th className="text-left pb-1.5 font-medium">Account</th>
                    <th className="text-right pb-1.5 font-medium">Amount (S$)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activeEntries.map((e, i) => (
                    <tr key={i}>
                      <td className="py-1.5">
                        <span className={`font-semibold ${e.direction === 'Dr' ? 'text-blue-600' : 'text-emerald-600'}`}>{e.direction}</span>
                      </td>
                      <td className="py-1.5 text-slate-700">
                        {editMode
                          ? <input value={e.account} onChange={ev => setEditEntries(prev => prev.map((r, j) => j === i ? { ...r, account: ev.target.value } : r))}
                              className="w-full border border-slate-300 rounded px-2 py-0.5 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-300" />
                          : e.account}
                      </td>
                      <td className="py-1.5 text-right font-medium text-slate-800">
                        {editMode
                          ? <input type="number" value={e.amount} onChange={ev => setEditEntries(prev => prev.map((r, j) => j === i ? { ...r, amount: Number(ev.target.value) } : r))}
                              className="w-28 border border-slate-300 rounded px-2 py-0.5 text-xs text-right focus:outline-none focus:ring-1 focus:ring-emerald-300" />
                          : e.amount.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Compliance / Singapore-specific note */}
          {result.note && (
            <div className="flex items-start gap-1.5 text-xs text-slate-500 bg-blue-50 rounded-lg p-2.5">
              <Info size={12} className="shrink-0 mt-0.5 text-blue-400" />
              <span>{result.note}</span>
            </div>
          )}

          {activeEntries && activeEntries.length > 0 && (
            <div className="flex gap-2 pt-1">
              <button onClick={handlePost}
                className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-medium py-2 rounded-lg transition-colors">
                Confirm & Post
              </button>
              <button onClick={() => { setEditMode(!editMode); if (!editMode) setEditEntries(result.entries.map(e => ({ ...e }))) }}
                className={`px-4 border text-xs font-medium py-2 rounded-lg transition-colors ${editMode ? 'border-emerald-300 bg-emerald-50 text-emerald-600' : 'border-slate-200 text-slate-500 hover:bg-slate-50'}`}>
                {editMode ? 'Done' : 'Edit'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* Posted log */}
      {postedLog.length > 0 && !result && !posted && (
        <div className="space-y-1.5">
          <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide">Recently Posted</p>
          {postedLog.map((log) => (
            <div key={log.ref} className="flex items-center justify-between px-3 py-2 bg-white border border-slate-100 rounded-lg">
              <div className="min-w-0">
                <p className="text-xs text-slate-600 truncate">{log.description}</p>
                <p className="text-[10px] text-slate-400">{log.time} SGT</p>
              </div>
              <span className="text-xs font-mono text-slate-400 shrink-0 ml-3">{log.ref}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

const FILE_ICONS = { pdf: '📄', jpg: '🖼️', jpeg: '🖼️', png: '🖼️', xlsx: '📊', csv: '📊' }
const FILE_SIZES = { pdf: '142 KB', jpg: '238 KB', jpeg: '238 KB', png: '312 KB', xlsx: '56 KB', csv: '28 KB' }

function AttachmentChip({ name }) {
  const ext = name.split('.').pop().toLowerCase()
  return (
    <span className="text-xs bg-white border border-slate-200 text-slate-600 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 cursor-default">
      <span>{FILE_ICONS[ext] || '📎'}</span>
      <span className="font-medium">{name}</span>
      <span className="text-slate-300">·</span>
      <span className="text-slate-400 text-[10px]">{FILE_SIZES[ext] || '—'}</span>
    </span>
  )
}

function nowSGT() {
  return new Date().toLocaleString('sv-SE', {
    timeZone: 'Asia/Singapore',
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit',
  }).replace('T', ' ')
}

function ApprovalQueue({ items, setItems, trails, setTrails }) {
  const [expandedId, setExpandedId] = useState(null)

  const act = (id, action) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, status: action } : i))
    // Finance accountant approves Step 3 (Finance Approval) — manager has already done Step 2
    setTrails(prev => {
      const trail = prev[id]
      if (!trail) return prev
      const updated = trail.workflow.map(step => {
        if (step.name === 'Finance Approval' && step.status === 'pending') {
          return {
            ...step,
            status: action === 'approved' ? 'completed' : 'rejected',
            time: nowSGT(),
            detail: action === 'approved'
              ? 'Approved by Finance Lead'
              : 'Rejected — does not meet policy requirements',
          }
        }
        return step
      })
      return { ...prev, [id]: { ...trail, workflow: updated } }
    })
  }

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id)
  }

  const getStatusBadgeClass = (status) => {
    if (status === 'completed') return 'bg-emerald-100 text-emerald-700 border-emerald-200'
    if (status === 'rejected') return 'bg-red-50 text-red-600 border-red-200'
    if (status === 'pending') return 'bg-amber-100 text-amber-700 border-amber-200'
    return 'bg-slate-100 text-slate-400 border-slate-200'
  }

  return (
    <div>
      {/* Claim list */}
      <div className="divide-y divide-slate-50">
        {items.map(item => {
          const s = statusMap[item.status]
          const StatusIcon = s.icon
          const isPending = item.status === 'pending'
          const trail = trails[item.id]
          const isExpanded = expandedId === item.id

          return (
            <div key={item.id}>
              <div className={`px-5 py-3.5 flex items-center gap-4 transition-colors ${isPending ? 'hover:bg-amber-50/40' : 'hover:bg-slate-50'}`}>
                <button onClick={() => toggleExpand(item.id)} className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                    <DollarSign size={14} className="text-slate-500" />
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-700">{item.name}</span>
                      <span className="text-xs text-slate-300">·</span>
                      <span className="text-xs text-slate-400">{item.type}</span>
                      {!item.compliance && (
                        <span className="text-xs bg-red-50 text-red-500 px-1.5 py-0.5 rounded font-medium">Over limit</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-slate-400">{item.date}</span>
                      <span className="text-xs text-slate-300">·</span>
                      <span className="text-xs font-mono text-slate-400">{item.id}</span>
                      {trail && (
                        <>
                          <span className="text-xs text-slate-300">·</span>
                          <span className="text-xs text-slate-500">
                            {trail.workflow.filter(w => w.status === 'completed').length}/{trail.workflow.length} steps
                          </span>
                        </>
                      )}
                    </div>
                    {item.reason && <p className="text-xs text-red-500 mt-0.5">{item.reason}</p>}
                  </div>
                  <span className="text-sm font-semibold text-slate-700 shrink-0">S${item.amount.toLocaleString()}</span>
                  <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full ${s.bg} shrink-0`}>
                    <StatusIcon size={12} className={s.text} />
                    <span className={`text-xs font-medium ${s.text}`}>{s.label}</span>
                  </div>
                  {isExpanded ? <ChevronUp size={14} className="text-slate-400 shrink-0" /> : <ChevronDown size={14} className="text-slate-400 shrink-0" />}
                </button>
                {isPending && (
                  <div className="flex gap-1.5 shrink-0" onClick={e => e.stopPropagation()}>
                    <button onClick={() => act(item.id, 'approved')}
                      className="flex items-center gap-1 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-medium px-2.5 py-1.5 rounded-lg transition-colors">
                      <ThumbsUp size={11} /> Approve
                    </button>
                    <button onClick={() => act(item.id, 'rejected')}
                      className="flex items-center gap-1 bg-red-50 hover:bg-red-100 text-red-500 text-xs font-medium px-2.5 py-1.5 rounded-lg transition-colors">
                      <ThumbsDown size={11} /> Reject
                    </button>
                  </div>
                )}
              </div>

              {/* Expanded detail panel */}
              {isExpanded && trail && (
                <div className="px-5 py-4 bg-slate-50 border-x border-b border-slate-200 slide-up">
                  {/* Claim info */}
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <Hash size={11} className="text-slate-400" />
                        <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wide">Claim ID</span>
                      </div>
                      <p className="text-xs font-semibold text-slate-700">{item.id}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <User size={11} className="text-slate-400" />
                        <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wide">Claimant</span>
                      </div>
                      <p className="text-xs font-semibold text-slate-700">{item.name}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <Calendar size={11} className="text-slate-400" />
                        <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wide">Submitted</span>
                      </div>
                      <p className="text-xs font-semibold text-slate-700">{item.date}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        <DollarSign size={11} className="text-slate-400" />
                        <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wide">Amount</span>
                      </div>
                      <p className="text-xs font-semibold text-slate-700">S${item.amount.toLocaleString()}</p>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-3 p-2.5 bg-white rounded-lg border border-slate-100">
                    <p className="text-xs font-medium text-slate-700">{trail.claimTitle}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{trail.description}</p>
                  </div>

                  {/* Attachments */}
                  {trail.attachments && trail.attachments.length > 0 && (
                    <div className="mb-3">
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <Paperclip size={11} className="text-slate-400" />
                        <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wide">Attachments ({trail.attachments.length})</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {trail.attachments.map((att, i) => (
                          <AttachmentChip key={i} name={att} />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Workflow timeline */}
                  <div>
                    <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wide">Approval Workflow</span>
                    <div className="mt-2 space-y-2">
                      {trail.workflow.map((step, i) => (
                        <div key={step.step} className="flex items-start gap-3">
                          {/* Step indicator */}
                          <div className="flex flex-col items-center shrink-0">
                            <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 ${
                                step.status === 'completed' ? 'bg-emerald-500 border-emerald-500 text-white' :
                                step.status === 'rejected'  ? 'bg-red-500 border-red-500 text-white' :
                                step.status === 'pending'   ? 'bg-amber-500 border-amber-500 text-white' :
                                                              'bg-slate-100 border-slate-300 text-slate-400'
                              }`}>
                              {step.status === 'completed' ? <CheckCircle size={13} /> :
                               step.status === 'rejected'  ? <XCircle size={13} /> :
                               step.status === 'pending'   ? <Clock size={13} /> :
                                                             <span className="text-xs font-bold">{step.step}</span>}
                            </div>
                            {i < trail.workflow.length - 1 && (
                              <div className={`w-0.5 h-6 mt-1 ${
                                step.status === 'completed' ? 'bg-emerald-500' :
                                step.status === 'rejected'  ? 'bg-red-400' :
                                                              'bg-slate-200'
                              }`} />
                            )}
                          </div>
                          {/* Step info */}
                          <div className={`flex-1 pb-2 rounded-lg p-2.5 border ${getStatusBadgeClass(step.status)}`}>
                            <div className="flex items-center justify-between">
                              <div>
                                <span className="text-[10px] font-bold opacity-70">Step {step.step}</span>
                                <p className="text-xs font-semibold">{step.name}</p>
                              </div>
                              <span className="text-[10px] font-medium opacity-70">{step.actor}</span>
                            </div>
                            {step.time && (
                              <div className="flex items-center gap-1 mt-1">
                                <Calendar size={9} className="opacity-60" />
                                <span className="text-[10px] opacity-70">{step.time}</span>
                              </div>
                            )}
                            {step.detail && (
                              <p className="text-[10px] mt-1 opacity-80 italic">{step.detail}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function FinanceCompliance({ claims = [], setSharedClaims, trails = {}, setSharedTrails }) {
  const [activeSection, setActiveSection] = useState('expenses')
  const approvalRef = useRef(null)

  const handleKPIAction = (action) => {
    if (action === 'approval-queue') {
      approvalRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <div className="space-y-6 fade-in">
      {/* Section Toggle */}
      <div className="flex gap-2">
        {[
          { id: 'expenses', label: 'Expense Management' },
          { id: 'accounting', label: 'Accounting & Tax' },
        ].map(({ id, label }) => (
          <button key={id} onClick={() => setActiveSection(id)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${activeSection === id
              ? 'bg-emerald-500 text-white'
              : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-200'}`}>
            {label}
          </button>
        ))}
      </div>

      {/* ─── EXPENSE MANAGEMENT ─── */}
      {activeSection === 'expenses' && (
        <>
          {/* Finance KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {financeKPIs.map((kpi, i) => (
              <KPICard key={i} {...kpi} icon={financeIcons[i]} onAction={handleKPIAction} />
            ))}
          </div>

          {/* Approval Queue */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden" ref={approvalRef}>
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-800">Approval Queue</h3>
              <span className="text-xs text-slate-400">
                {claims.filter(e => e.status === 'pending').length} pending · {claims.length} total
              </span>
            </div>
            <ApprovalQueue
              items={claims}
              setItems={setSharedClaims}
              trails={trails}
              setTrails={setSharedTrails}
            />
          </div>

        </>
      )}

      {/* ─── ACCOUNTING Q&A ─── */}
      {activeSection === 'accounting' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-card">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 bg-emerald-100 rounded-xl flex items-center justify-center shrink-0">
              <Sparkles size={18} className="text-emerald-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-800">Accounting Assistant</h3>
              <p className="text-xs text-slate-400">Ask any accounting question — Singapore SFRS, GST 9%, CPF, IRAS compliant</p>
            </div>
          </div>
          <JournalAssistant />
        </div>
      )}
    </div>
  )
}