import { useState } from 'react'
import { expenseKPIs, expenseList, complianceRules } from '../../data/mockData'
import KPICard from '../KPICard'
import TravelBooking from '../TravelBooking'
import { CheckCircle, XCircle, Clock, DollarSign, ShieldCheck, AlertTriangle, Upload, ChevronRight, Plane, Sparkles } from 'lucide-react'

const icons = [DollarSign, ShieldCheck, Clock, AlertTriangle]

const statusMap = {
  pending: { label: 'Pending', bg: 'bg-amber-50', text: 'text-amber-700', icon: Clock },
  approved: { label: 'Approved', bg: 'bg-emerald-50', text: 'text-emerald-700', icon: CheckCircle },
  rejected: { label: 'Rejected', bg: 'bg-red-50', text: 'text-red-600', icon: XCircle },
  paid: { label: 'Paid', bg: 'bg-blue-50', text: 'text-blue-600', icon: CheckCircle },
}

function SubmitForm() {
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('Business Travel')
  const [destination, setDestination] = useState('')
  const [warning, setWarning] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  const checkCompliance = (val, t, dest) => {
    const num = parseFloat(val)
    if (t === 'Business Travel' && dest && num > 0) {
      const limit = dest.toLowerCase() === 'singapore' ? 250 : 400
      if (num > limit) {
        setWarning(`Hotel cap for ${dest} is S$${limit}/night. This claim exceeds limit by S$${(num - limit).toFixed(0)}.`)
        return
      }
    }
    if (t === 'Client Entertainment' && num > 150) {
      setWarning('Entertainment per-pax limit is S$150. Please attach an attendee list.')
      return
    }
    setWarning(null)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-10 fade-in">
        <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-3">
          <CheckCircle size={24} className="text-emerald-500" />
        </div>
        <p className="font-semibold text-slate-800 mb-1">Claim Submitted</p>
        <p className="text-xs text-slate-400 mb-4">Estimated approval within 1 working day</p>
        <button onClick={() => { setSubmitted(false); setAmount(''); setWarning(null) }}
          className="text-xs text-emerald-600 font-medium hover:underline">Submit another claim</button>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-slate-500 mb-1 block">Expense Type</label>
          <select
            value={type}
            onChange={(e) => { setType(e.target.value); checkCompliance(amount, e.target.value, destination) }}
            className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-300 bg-white"
          >
            {['Business Travel', 'Client Entertainment', 'Office Supplies', 'Training & Development', 'Others'].map(t => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs font-medium text-slate-500 mb-1 block">Amount (S$)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => { setAmount(e.target.value); checkCompliance(e.target.value, type, destination) }}
            placeholder="0.00"
            className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-300"
          />
        </div>
      </div>

      {type === 'Business Travel' && (
        <div>
          <label className="text-xs font-medium text-slate-500 mb-1 block">Destination</label>
          <input
            type="text"
            value={destination}
            onChange={(e) => { setDestination(e.target.value); checkCompliance(amount, type, e.target.value) }}
            placeholder="e.g. Singapore, Tokyo, London"
            className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-300"
          />
        </div>
      )}

      {warning ? (
        <div className="flex items-start gap-2 bg-red-50 border border-red-100 rounded-lg p-3">
          <AlertTriangle size={14} className="text-red-500 shrink-0 mt-0.5" />
          <p className="text-xs text-red-600">{warning}</p>
        </div>
      ) : amount && (
        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 rounded-lg p-3">
          <CheckCircle size={14} className="text-emerald-500" />
          <p className="text-xs text-emerald-600">Compliance check passed — ready to submit</p>
        </div>
      )}

      <div className="border-2 border-dashed border-slate-200 rounded-lg p-4 text-center hover:border-emerald-300 transition-colors cursor-pointer">
        <Upload size={18} className="text-slate-300 mx-auto mb-1" />
        <p className="text-xs text-slate-400">Upload receipt / tax invoice (JPG, PDF)</p>
      </div>

      <button
        onClick={() => setSubmitted(true)}
        disabled={!amount}
        className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-100 disabled:text-slate-400 text-white font-medium text-sm py-2.5 rounded-lg transition-colors"
      >
        Submit Claim
      </button>
    </div>
  )
}

export default function ExpenseHub() {
  const [showTravel, setShowTravel] = useState(false)

  return (
    <div className="space-y-6 fade-in">
      {showTravel && <TravelBooking onClose={() => setShowTravel(false)} />}

      {/* AI Travel Booking CTA */}
      <div className="bg-gradient-to-r from-blue-50 to-emerald-50 border border-emerald-100 rounded-xl p-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
            <Plane size={20} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800">Book Business Travel</p>
            <p className="text-xs text-slate-500 mt-0.5">AI agent searches flights & hotels within your policy · Auto-submits expense report</p>
          </div>
        </div>
        <button
          onClick={() => setShowTravel(true)}
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors shrink-0"
        >
          <Sparkles size={14} />
          Start Booking
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {expenseKPIs.map((kpi, i) => <KPICard key={i} {...kpi} icon={icons[i]} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card">
          <h3 className="text-sm font-semibold text-slate-800 mb-4">Smart Expense Claim</h3>
          <SubmitForm />
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-800">Expense Records</h3>
            <span className="text-xs text-slate-400">{expenseList.length} records</span>
          </div>
          <div className="divide-y divide-slate-50">
            {expenseList.map((item) => {
              const s = statusMap[item.status]
              const StatusIcon = s.icon
              return (
                <div key={item.id} className="px-5 py-3.5 flex items-center gap-4 hover:bg-slate-50 transition-colors cursor-pointer">
                  <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center shrink-0">
                    <DollarSign size={14} className="text-slate-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-700">{item.name}</span>
                      <span className="text-xs text-slate-400">·</span>
                      <span className="text-xs text-slate-400">{item.type}</span>
                      {!item.compliance && (
                        <span className="text-xs bg-red-50 text-red-500 px-1.5 py-0.5 rounded font-medium">Over limit</span>
                      )}
                    </div>
                    {item.reason && <p className="text-xs text-red-500 mt-0.5">{item.reason}</p>}
                    <p className="text-xs text-slate-400 mt-0.5">{item.date}</p>
                  </div>
                  <span className="text-sm font-semibold text-slate-700">S${item.amount.toLocaleString()}</span>
                  <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full ${s.bg} shrink-0`}>
                    <StatusIcon size={12} className={s.text} />
                    <span className={`text-xs font-medium ${s.text}`}>{s.label}</span>
                  </div>
                  <ChevronRight size={14} className="text-slate-300 shrink-0" />
                </div>
              )
            })}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card">
        <h3 className="text-sm font-semibold text-slate-800 mb-4">Policy Quick Reference</h3>
        <div className="space-y-3">
          {complianceRules.map((rule, i) => (
            <div key={i} className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
              <div className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${rule.violations > 0 ? 'bg-red-100' : 'bg-emerald-100'}`}>
                {rule.violations > 0
                  ? <AlertTriangle size={11} className="text-red-500" />
                  : <CheckCircle size={11} className="text-emerald-500" />}
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-700">{rule.category}</p>
                <p className="text-xs text-slate-400 mt-0.5">{rule.standard}</p>
                {rule.violations > 0 && (
                  <p className="text-xs text-red-500 mt-0.5">{rule.violations} violation(s) this month</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
