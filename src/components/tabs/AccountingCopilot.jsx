import { useState } from 'react'
import { accountingKPIs, journalSuggestions, taxAlerts, monthlyVoucherData } from '../../data/mockData'
import KPICard from '../KPICard'
import { FileText, Sparkles, AlertTriangle, Info, CheckCircle, TrendingUp, Zap } from 'lucide-react'
import {
  ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'

const icons = [FileText, Sparkles, TrendingUp, AlertTriangle]

const alertConfig = {
  danger: { bg: 'bg-red-50', border: 'border-red-100', icon: AlertTriangle, iconColor: 'text-red-500', badge: 'bg-red-100 text-red-700' },
  warning: { bg: 'bg-amber-50', border: 'border-amber-100', icon: AlertTriangle, iconColor: 'text-amber-500', badge: 'bg-amber-100 text-amber-700' },
  info: { bg: 'bg-blue-50', border: 'border-blue-100', icon: Info, iconColor: 'text-blue-500', badge: 'bg-blue-100 text-blue-700' },
}

const JOURNAL_PRESETS = [
  'Received S$530,000 from client',
  'Paid supplier S$280,000',
  'Accrued staff salaries S$1,200,000',
  'Purchased office equipment S$80,000, invoice received',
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

  const handleGenerate = (text) => {
    const query = text || input
    if (!query.trim()) return
    setInput(query)
    setLoading(true)
    setResult(null)
    setTimeout(() => {
      setResult(aiResponses[query] || {
        entries: journalSuggestions[0].entries,
        confidence: 92,
        note: 'AI-generated journal entry based on your description. Please review before posting.',
      })
      setLoading(false)
    }, 900)
  }

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
          placeholder="Describe the transaction, e.g. Received S$530K from client..."
          className="flex-1 text-sm border border-slate-200 rounded-lg px-3 py-2.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-300"
        />
        <button
          onClick={() => handleGenerate()}
          disabled={loading || !input.trim()}
          className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-100 disabled:text-slate-400 text-white text-sm font-medium px-4 rounded-lg transition-colors"
        >
          <Zap size={14} />
          Generate
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {JOURNAL_PRESETS.map((p) => (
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

      {result && (
        <div className="bg-slate-50 rounded-lg p-4 slide-up">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-emerald-500" />
              <span className="text-xs font-semibold text-slate-700">AI Suggested Journal Entry</span>
            </div>
            <span className="text-xs bg-emerald-100 text-emerald-700 font-medium px-2 py-0.5 rounded-full">
              Confidence {result.confidence}%
            </span>
          </div>

          <table className="w-full text-xs mb-3">
            <thead>
              <tr className="text-slate-400 border-b border-slate-200">
                <th className="text-left pb-1.5 font-medium w-10">Dir.</th>
                <th className="text-left pb-1.5 font-medium">Account</th>
                <th className="text-right pb-1.5 font-medium">Amount (S$)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {result.entries.map((e, i) => (
                <tr key={i}>
                  <td className="py-1.5">
                    <span className={`font-semibold ${e.direction === 'Dr' ? 'text-blue-600' : 'text-emerald-600'}`}>
                      {e.direction}
                    </span>
                  </td>
                  <td className="py-1.5 text-slate-700">{e.account}</td>
                  <td className="py-1.5 text-right font-medium text-slate-800">
                    {e.amount.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {result.note && (
            <div className="flex items-start gap-1.5 text-xs text-slate-500">
              <Info size={12} className="shrink-0 mt-0.5 text-blue-400" />
              <span>{result.note}</span>
            </div>
          )}

          <div className="flex gap-2 mt-3">
            <button className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-medium py-2 rounded-lg transition-colors">
              Confirm & Post
            </button>
            <button className="px-4 border border-slate-200 text-slate-500 text-xs font-medium py-2 rounded-lg hover:bg-slate-50 transition-colors">
              Edit
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default function AccountingCopilot() {
  return (
    <div className="space-y-6 fade-in">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {accountingKPIs.map((kpi, i) => <KPICard key={i} {...kpi} icon={icons[i]} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 bg-emerald-100 rounded-lg flex items-center justify-center">
              <Sparkles size={14} className="text-emerald-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-800">AI Journal Entry Assistant</h3>
              <p className="text-xs text-slate-400">Describe a transaction — AI generates Dr/Cr entries</p>
            </div>
          </div>
          <JournalAssistant />
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-800">Vendor Alerts & Recommendations</h3>
            <span className="text-xs text-slate-400">{taxAlerts.length} alerts</span>
          </div>
          <div className="space-y-3">
            {taxAlerts.map((alert) => {
              const c = alertConfig[alert.level]
              const AlertIcon = c.icon
              return (
                <div key={alert.id} className={`border ${c.border} ${c.bg} rounded-lg p-3`}>
                  <div className="flex items-start gap-3">
                    <AlertIcon size={15} className={`${c.iconColor} shrink-0 mt-0.5`} />
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-slate-700">{alert.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{alert.desc}</p>
                    </div>
                    <button className={`shrink-0 text-xs font-medium px-2 py-1 rounded ${c.badge} whitespace-nowrap`}>
                      {alert.action}
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-800">Voucher Volume & AI Accuracy Trend</h3>
            <p className="text-xs text-slate-400 mt-0.5">Last 6 months</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-full font-medium">
            <CheckCircle size={12} />
            Avg. AI Accuracy 96.2%
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <ComposedChart data={monthlyVoucherData} margin={{ top: 4, right: 16, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <YAxis yAxisId="right" orientation="right" domain={[94, 98]} tickFormatter={(v) => `${v}%`} tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <Tooltip formatter={(v, name) => name === 'count' ? [`${v} vouchers`, 'Volume'] : [`${v}%`, 'AI Accuracy']} />
            <Bar yAxisId="left" dataKey="count" fill="#E0F2FE" radius={[4, 4, 0, 0]} name="count" />
            <Line yAxisId="right" type="monotone" dataKey="aiAccuracy" stroke="#10B981" strokeWidth={2} dot={{ r: 3, fill: '#10B981' }} name="aiAccuracy" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
