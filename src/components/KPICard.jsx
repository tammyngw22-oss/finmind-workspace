import { TrendingUp, TrendingDown, Minus, ExternalLink } from 'lucide-react'
import { useCountUp } from '../hooks/useCountUp'

const colorMap = {
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-100' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-100' },
  red: { bg: 'bg-red-50', text: 'text-red-500', border: 'border-red-100' },
  blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-100' },
}

export default function KPICard({ label, value, unit, trend, color = 'emerald', icon: Icon, action, onAction }) {
  const animated = useCountUp(value)
  const c = colorMap[color] || colorMap.emerald

  const trendPositive = trend > 0
  const trendNegative = trend < 0

  return (
    <div
      className={`bg-white rounded-xl border border-slate-200 p-5 shadow-card transition-shadow duration-200 ${action ? 'cursor-pointer hover:ring-2 hover:ring-emerald-200 hover:shadow-card-hover' : 'hover:shadow-card-hover'}`}
      onClick={() => action && onAction?.(action)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-slate-500">{label}</span>
          {action && <ExternalLink size={12} className="text-slate-300" />}
        </div>
        {Icon && (
          <div className={`w-8 h-8 rounded-lg ${c.bg} flex items-center justify-center`}>
            <Icon size={16} className={c.text} />
          </div>
        )}
      </div>

      <div className="flex items-end gap-1 mb-2 count-up">
        {unit === 'S$' && <span className="text-lg font-semibold text-slate-400 mb-0.5">S$</span>}
        <span className={`text-3xl font-bold ${c.text}`}>{animated}</span>
        {unit !== 'S$' && unit && <span className="text-sm font-medium text-slate-400 mb-1 ml-0.5">{unit}</span>}
      </div>

      {trend !== null && trend !== undefined ? (
        <div className="flex items-center gap-1">
          {trendPositive && <TrendingUp size={13} className="text-emerald-500" />}
          {trendNegative && <TrendingDown size={13} className="text-red-500" />}
          {!trendPositive && !trendNegative && <Minus size={13} className="text-slate-400" />}
          <span className={`text-xs font-medium ${trendPositive ? 'text-emerald-600' : trendNegative ? 'text-red-500' : 'text-slate-400'}`}>
            {trendPositive ? '+' : ''}{trend}{unit === '%' ? 'pp' : ''} vs last month
          </span>
        </div>
      ) : (
        <div className="h-4" />
      )}
    </div>
  )
}