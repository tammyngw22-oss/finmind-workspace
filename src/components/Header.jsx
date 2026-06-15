import { ChevronDown } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

export const ROLES = [
  { id: 'employee', label: 'David Lim', role: 'Employee', grade: 'L4-L5', avatar: 'DL', color: 'bg-blue-100 text-blue-600' },
  { id: 'accountant', label: 'Sarah Tan', role: 'Finance Lead', grade: 'L8', avatar: 'ST', color: 'bg-purple-100 text-purple-600' },
]

export default function Header({ activeRole, onRoleChange }) {
  const [roleOpen, setRoleOpen] = useState(false)
  const roleRef = useRef(null)

  const currentRole = ROLES.find(r => r.id === activeRole) || ROLES[0]

  useEffect(() => {
    if (!roleOpen) return
    const handleClickOutside = (e) => {
      if (roleRef.current && !roleRef.current.contains(e.target)) setRoleOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [roleOpen])

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
      <div className="max-w-screen-xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" />
              <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" />
            </svg>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-bold text-slate-800">FinMind</span>
            <span className="text-xs font-medium text-slate-400 tracking-wide">WORKSPACE</span>
          </div>
        </div>

        {/* Role Switcher */}
        <div className="relative" ref={roleRef}>
          <button
            onClick={() => setRoleOpen(!roleOpen)}
            className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${currentRole.color}`}>
              {currentRole.avatar}
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-slate-700 leading-tight">{currentRole.label}</p>
              <p className="text-xs text-slate-400">{currentRole.role} · {currentRole.grade}</p>
            </div>
            <ChevronDown size={14} className={`text-slate-400 transition-transform ${roleOpen ? 'rotate-180' : ''}`} />
          </button>

          {roleOpen && (
            <div className="absolute right-0 top-12 w-60 bg-white border border-slate-200 rounded-xl shadow-lg p-2 slide-up z-50">
              <p className="text-xs font-semibold text-slate-400 px-2 py-1">Switch Role</p>
              {ROLES.map(r => (
                <button
                  key={r.id}
                  onClick={() => { onRoleChange(r.id); setRoleOpen(false) }}
                  className={`w-full flex items-center gap-3 px-2 py-2 rounded-lg transition-colors text-left ${r.id === activeRole ? 'bg-emerald-50' : 'hover:bg-slate-50'}`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${r.color}`}>
                    {r.avatar}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-700">{r.label}</p>
                    <p className="text-xs text-slate-400">{r.role} · {r.grade}</p>
                  </div>
                  {r.id === activeRole && <span className="ml-auto text-xs text-emerald-500 font-medium">Active</span>}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
