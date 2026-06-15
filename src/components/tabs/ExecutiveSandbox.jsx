import { useState } from 'react'
import { executiveKPIs, cashFlowData, departmentCostData, scenarioDefaults } from '../../data/mockData'
import KPICard from '../KPICard'
import { TrendingUp, Percent, Calendar, AlertCircle, SlidersHorizontal, Building2 } from 'lucide-react'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine, Cell
} from 'recharts'

const icons = [TrendingUp, Percent, Calendar, AlertCircle]

function formatK(v) { return `S$${(v / 1000).toFixed(0)}K` }

const CashTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-lg p-3 text-xs">
      <p className="font-semibold text-slate-700 mb-1.5">{label}</p>
      {payload.map((p) => (
        <div key={p.dataKey} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-slate-500">
            {p.dataKey === 'inflow' ? 'Cash In' : p.dataKey === 'outflow' ? 'Cash Out' : 'Net Cash Flow'}:
          </span>
          <span className="font-medium text-slate-700">{formatK(p.value)}</span>
        </div>
      ))}
    </div>
  )
}

function ScenarioSimulator() {
  const [growth, setGrowth] = useState(scenarioDefaults.revenueGrowth)
  const [costCut, setCostCut] = useState(scenarioDefaults.costReduction)
  const [headcount, setHeadcount] = useState(scenarioDefaults.headcount)

  const baseRevenue = 2341800
  const baseExpense = 1420000
  const projectedRevenue = baseRevenue * (1 + growth / 100)
  const projectedExpense = baseExpense * (1 - costCut / 100) + headcount * 8000
  const projectedProfit = projectedRevenue - projectedExpense
  const profitMargin = ((projectedProfit / projectedRevenue) * 100).toFixed(1)
  const isHealthy = projectedProfit > 0

  return (
    <div className="space-y-4">
      {[
        { label: 'Revenue Growth Target', value: growth, setter: setGrowth, min: -20, max: 50, unit: '%', color: 'emerald' },
        { label: 'Cost Reduction Target', value: costCut, setter: setCostCut, min: 0, max: 30, unit: '%', color: 'blue' },
        { label: 'Team Headcount', value: headcount, setter: setHeadcount, min: 50, max: 150, unit: ' pax', color: 'amber' },
      ].map(({ label, value, setter, min, max, unit, color }) => (
        <div key={label}>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-slate-500">{label}</span>
            <span className={`text-xs font-bold ${color === 'emerald' ? 'text-emerald-600' : color === 'blue' ? 'text-blue-600' : 'text-amber-600'}`}>
              {value > 0 && unit === '%' ? '+' : ''}{value}{unit}
            </span>
          </div>
          <input
            type="range" min={min} max={max} value={value}
            onChange={(e) => setter(Number(e.target.value))}
            className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, ${color === 'emerald' ? '#10B981' : color === 'blue' ? '#2563EB' : '#F59E0B'} ${((value - min) / (max - min)) * 100}%, #E2E8F0 0%)`
            }}
          />
          <div className="flex justify-between text-xs text-slate-300 mt-0.5">
            <span>{min}{unit}</span><span>{max}{unit}</span>
          </div>
        </div>
      ))}

      <div className={`rounded-lg p-4 mt-2 ${isHealthy ? 'bg-emerald-50 border border-emerald-100' : 'bg-red-50 border border-red-100'}`}>
        <p className="text-xs font-semibold text-slate-600 mb-2">Scenario Projection</p>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <p className="text-xs text-slate-400">Proj. Revenue</p>
            <p className="text-sm font-bold text-slate-800 mt-0.5">S${(projectedRevenue / 1000).toFixed(0)}K</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Proj. Profit</p>
            <p className={`text-sm font-bold mt-0.5 ${isHealthy ? 'text-emerald-600' : 'text-red-500'}`}>
              S${(projectedProfit / 1000).toFixed(0)}K
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Net Margin</p>
            <p className={`text-sm font-bold mt-0.5 ${isHealthy ? 'text-emerald-600' : 'text-red-500'}`}>
              {profitMargin}%
            </p>
          </div>
        </div>
        {!isHealthy && (
          <p className="text-xs text-red-500 mt-2 text-center">⚠ Current parameters project a loss — adjust revenue or cost targets</p>
        )}
      </div>
    </div>
  )
}

export default function ExecutiveSandbox() {
  return (
    <div className="space-y-6 fade-in">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {executiveKPIs.map((kpi, i) => <KPICard key={i} {...kpi} icon={icons[i]} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-800">Cash Flow Trend (with Forecast)</h3>
              <p className="text-xs text-slate-400 mt-0.5">Actuals + 3-month forward projection</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs bg-amber-50 text-amber-600 px-2 py-1 rounded-full font-medium">
              <Calendar size={11} />
              127-day runway
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={cashFlowData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gradInflow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradNet" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#94A3B8' }} tickFormatter={formatK} axisLine={false} tickLine={false} />
              <Tooltip content={<CashTooltip />} />
              <ReferenceLine x="Jun" stroke="#94A3B8" strokeDasharray="4 4" label={{ value: 'Today', fontSize: 10, fill: '#94A3B8' }} />
              <Area type="monotone" dataKey="inflow" stroke="#10B981" strokeWidth={2} fill="url(#gradInflow)" dot={false} />
              <Area type="monotone" dataKey="net" stroke="#2563EB" strokeWidth={2} fill="url(#gradNet)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 mt-2 justify-center">
            <div className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-emerald-500 rounded" /><span className="text-xs text-slate-400">Cash Inflow</span></div>
            <div className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-blue-600 rounded" /><span className="text-xs text-slate-400">Net Cash Flow</span></div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 bg-blue-50 rounded-lg flex items-center justify-center">
              <SlidersHorizontal size={14} className="text-blue-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-800">Scenario Sandbox</h3>
              <p className="text-xs text-slate-400">Drag sliders to project outcomes</p>
            </div>
          </div>
          <ScenarioSimulator />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Building2 size={15} className="text-slate-500" />
            <h3 className="text-sm font-semibold text-slate-800">Department Cost Analysis</h3>
          </div>
          <span className="text-xs text-slate-400">Budget vs Actual</span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={departmentCostData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="dept" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} tickFormatter={formatK} axisLine={false} tickLine={false} />
              <Tooltip formatter={(v) => formatK(v)} />
              <Bar dataKey="budget" fill="#E2E8F0" radius={[3, 3, 0, 0]} name="Budget" />
              <Bar dataKey="actual" radius={[3, 3, 0, 0]} name="Actual">
                {departmentCostData.map((d, i) => (
                  <Cell key={i} fill={d.actual > d.budget ? '#EF4444' : '#10B981'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          <div className="space-y-3">
            {departmentCostData.map((d) => {
              const over = d.actual > d.budget
              const diff = Math.abs(d.actual - d.budget)
              return (
                <div key={d.dept} className="flex items-center gap-3">
                  <span className="text-xs text-slate-500 w-20 shrink-0">{d.dept}</span>
                  <div className="flex-1 bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${over ? 'bg-red-400' : 'bg-emerald-400'}`}
                      style={{ width: `${d.efficiency}%` }}
                    />
                  </div>
                  <span className={`text-xs font-semibold w-16 text-right shrink-0 ${over ? 'text-red-500' : 'text-emerald-600'}`}>
                    {over ? '+' : '-'}S${(diff / 1000).toFixed(0)}K
                  </span>
                </div>
              )
            })}
            <div className="flex gap-3 text-xs text-slate-400 pt-1">
              <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400" />Under budget</div>
              <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-400" />Over budget</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
