import { overviewKPIs, pendingItems, revenueData } from '../../data/mockData'
import KPICard from '../KPICard'
import { TrendingUp, Receipt, BookOpen, AlertTriangle, Clock, ChevronRight } from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'

const icons = [TrendingUp, Receipt, BookOpen, AlertTriangle]

const statusConfig = {
  pending: { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-400' },
  warning: { bg: 'bg-red-50',   text: 'text-red-600',   dot: 'bg-red-400' },
  danger:  { bg: 'bg-red-50',   text: 'text-red-600',   dot: 'bg-red-500' },
}

function formatK(v) {
  if (v >= 1000000) return `${(v / 1000000).toFixed(1)}M`
  if (v >= 1000) return `${(v / 1000).toFixed(0)}K`
  return v
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-lg p-3 text-xs">
      <p className="font-semibold text-slate-700 mb-1.5">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-slate-500">{p.name === 'revenue' ? 'Revenue' : 'Expenses'}:</span>
          <span className="font-medium text-slate-700">S${(p.value / 1000).toFixed(0)}K</span>
        </div>
      ))}
    </div>
  )
}

export default function Overview() {
  return (
    <div className="space-y-6 fade-in">
      {/* KPI Row */}
      <section>
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">Key Metrics</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {overviewKPIs.map((kpi, i) => (
            <KPICard key={i} {...kpi} icon={icons[i]} />
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <section className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-800">Revenue & Expense Trend</h3>
              <p className="text-xs text-slate-400 mt-0.5">Last 6 months</p>
            </div>
            <span className="text-xs bg-emerald-50 text-emerald-600 font-medium px-2 py-1 rounded-full">
              Net Margin 39.4%
            </span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={revenueData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} tickFormatter={formatK} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2} fill="url(#gradRevenue)" name="revenue" dot={{ r: 3, fill: '#10B981', strokeWidth: 0 }} />
              <Area type="monotone" dataKey="expense" stroke="#F59E0B" strokeWidth={2} fill="url(#gradExpense)" name="expense" dot={{ r: 3, fill: '#F59E0B', strokeWidth: 0 }} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 mt-2 justify-center">
            <div className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-emerald-500 rounded" /><span className="text-xs text-slate-400">Revenue</span></div>
            <div className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-amber-500 rounded" /><span className="text-xs text-slate-400">Expenses</span></div>
          </div>
        </section>

        {/* Pending Items */}
        <section className="bg-white rounded-xl border border-slate-200 p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-800">Action Required</h3>
            <span className="text-xs bg-red-50 text-red-500 font-semibold px-2 py-0.5 rounded-full">{pendingItems.length} items</span>
          </div>
          <div className="space-y-2.5">
            {pendingItems.map((item) => {
              const s = statusConfig[item.status] || statusConfig.pending
              return (
                <div key={item.id} className={`flex items-start gap-3 p-3 rounded-lg ${s.bg} cursor-pointer hover:opacity-90 transition-opacity`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${s.dot} mt-1.5 shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-700 truncate">{item.title}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Clock size={10} className="text-slate-400" />
                      <span className="text-xs text-slate-400">{item.time}</span>
                    </div>
                  </div>
                  <ChevronRight size={13} className="text-slate-400 shrink-0 mt-0.5" />
                </div>
              )
            })}
          </div>
        </section>
      </div>

      {/* ROI Summary */}
      <section className="grid grid-cols-3 gap-4">
        {[
          { label: 'Compliance Losses Prevented', value: 'S$14,200', sub: '+31% vs same period last year', color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Finance Hours Saved by AI', value: '68 hrs', sub: 'Month-end closed 2 days early', color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Tax Risk Mitigation Value', value: 'S$8,400', sub: 'Avoided late filing penalties', color: 'text-amber-600', bg: 'bg-amber-50' },
        ].map((s, i) => (
          <div key={i} className={`${s.bg} rounded-xl p-4 border border-slate-100`}>
            <p className="text-xs text-slate-500 mb-2">{s.label}</p>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-slate-400 mt-1">{s.sub}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
