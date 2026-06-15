import { Receipt, ShieldCheck } from 'lucide-react'

const ROLE_TABS = {
  employee: [
    { id: 'my-expenses', label: 'My Expenses', icon: Receipt },
  ],
  accountant: [
    { id: 'my-expenses', label: 'My Expenses', icon: Receipt },
    { id: 'finance', label: 'Finance & Compliance', icon: ShieldCheck },
  ],
}

export default function TabNav({ active, onChange, activeRole = 'employee' }) {
  const tabs = ROLE_TABS[activeRole] || ROLE_TABS.employee

  return (
    <div className="bg-white border-b border-slate-200 sticky top-14 z-30">
      <div className="max-w-screen-xl mx-auto px-6">
        <div className="flex gap-0">
          {tabs.map(({ id, label, icon: Icon }) => {
            const isActive = active === id
            return (
              <button
                key={id}
                onClick={() => onChange(id)}
                className={`flex items-center gap-2 px-4 py-3.5 text-sm font-medium border-b-2 transition-all duration-150 whitespace-nowrap
                  ${isActive
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-200'
                  }`}
              >
                <Icon size={16} />
                {label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
