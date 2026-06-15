import { useState } from 'react'
import Header from './components/Header'
import TabNav from './components/TabNav'
import MyExpenses from './components/tabs/MyExpenses'
import FinanceCompliance from './components/tabs/FinanceCompliance'
import Chatbot from './components/Chatbot'
import { expenseList, approvalTrails } from './data/mockData'

const roleDefaultTab = {
  employee: 'my-expenses',
  accountant: 'finance',
}

function nowSGT() {
  return new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Singapore' })
    .replace('T', ' ').slice(0, 16)
}

export default function App() {
  const [activeRole, setActiveRole] = useState('employee')
  const [activeTab, setActiveTab] = useState('my-expenses')

  // Shared claim state — both MyExpenses and FinanceCompliance read/write here
  const [sharedClaims, setSharedClaims] = useState(expenseList)
  const [sharedTrails, setSharedTrails] = useState(approvalTrails)

  const handleRoleChange = (role) => {
    setActiveRole(role)
    setActiveTab(roleDefaultTab[role] || 'my-expenses')
  }

  // Called when an employee/accountant submits a new expense via QuickClaimForm
  const handleNewExpense = (claim, submitterName) => {
    const id = 'Q-' + Date.now().toString().slice(-6)
    const now = nowSGT()

    setSharedClaims(prev => [{
      id,
      name: submitterName,
      type: claim.type,
      amount: claim.amount,
      date: claim.date,
      status: 'pending',
      compliance: true,
    }, ...prev])

    setSharedTrails(prev => ({
      ...prev,
      [id]: {
        claimTitle: claim.desc,
        description: `${claim.type} — submitted via FinMind Workspace`,
        attachments: [],
        workflow: [
          { step: 1, name: 'Submit Claim',      actor: submitterName,                status: 'completed', time: now, detail: 'Submitted via FinMind Workspace' },
          { step: 2, name: 'Manager Review',     actor: 'System (auto-approved)',     status: 'completed', time: now, detail: 'Within policy limits — auto-approved' },
          { step: 3, name: 'Finance Approval',   actor: 'Sarah Tan (Finance Lead)',   status: 'pending',   time: null, detail: null },
          { step: 4, name: 'Payment Processing', actor: 'Accounts Payable',           status: 'waiting',   time: null, detail: null },
        ],
      },
    }))
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header activeRole={activeRole} onRoleChange={handleRoleChange} />
      <TabNav active={activeTab} onChange={setActiveTab} activeRole={activeRole} />
      <main className="max-w-screen-xl mx-auto px-6 py-6">
        {activeTab === 'my-expenses' && (
          <MyExpenses activeRole={activeRole} onNewExpense={handleNewExpense} />
        )}
        {activeTab === 'finance' && (
          <FinanceCompliance
            claims={sharedClaims}
            setSharedClaims={setSharedClaims}
            trails={sharedTrails}
            setSharedTrails={setSharedTrails}
          />
        )}
      </main>
      <Chatbot activeRole={activeRole} />
    </div>
  )
}