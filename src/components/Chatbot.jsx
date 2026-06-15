import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Bot, User, Sparkles } from 'lucide-react'
import { chatResponses } from '../data/mockData'
import { chatWithAI } from '../api/aiClient'

const INITIAL_MESSAGE = {
  id: 0,
  role: 'bot',
  text: "Hi! I'm your **FinMind AI Assistant** ✨\n\nI can help you with:\n• Expense policy & compliance queries\n• Tax questions\n• Financial data & reporting\n• Accounting & journal entries\n\nHow can I help you today?",
  time: new Date().toLocaleTimeString('en-SG', { hour: '2-digit', minute: '2-digit' }),
}

const QUICK_BY_ROLE = {
  employee: ['What is the hotel cap overseas?', 'Can I book business class?', 'How long does reimbursement take?', 'What receipts do I need?'],
  accountant: ['Any vendor invoices expiring soon?', 'How to record a refund?', 'What is the R&D deduction rate?', 'When is tax filing due?'],
  executive: ['How is our cash flow looking?', 'Which dept is over budget?', 'What is our gross margin?', 'Forecast next quarter revenue'],
}

function pickResponse(text) {
  const t = text.toLowerCase()
  if (t.includes('expense') || t.includes('claim') || t.includes('travel') || t.includes('hotel') || t.includes('receipt') || t.includes('reimburse'))
    return chatResponses.expense[Math.floor(Math.random() * chatResponses.expense.length)]
  if (t.includes('tax') || t.includes('iras') || t.includes('deduct'))
    return chatResponses.tax[Math.floor(Math.random() * chatResponses.tax.length)]
  if (t.includes('revenue') || t.includes('cash') || t.includes('profit') || t.includes('margin') || t.includes('data') || t.includes('flow'))
    return chatResponses.revenue[Math.floor(Math.random() * chatResponses.revenue.length)]
  return chatResponses.default[Math.floor(Math.random() * chatResponses.default.length)]
}

function renderText(text) {
  return text.split('\n').map((line, i) => {
    const parts = line.split(/\*\*(.+?)\*\*/g)
    return (
      <span key={i}>
        {parts.map((p, j) => j % 2 === 1 ? <strong key={j} className="font-semibold">{p}</strong> : p)}
        {i < text.split('\n').length - 1 && <br />}
      </span>
    )
  })
}

export default function Chatbot({ activeRole = 'employee' }) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([INITIAL_MESSAGE])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)
  const chatRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 200)
  }, [open])

  // 点击聊天窗口外部关闭
  useEffect(() => {
    if (!open) return
    const handleClickOutside = (e) => {
      if (chatRef.current && !chatRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [open])

  const sendMessage = async (text) => {
    const content = text || input.trim()
    if (!content) return

    const userMsg = {
      id: Date.now(),
      role: 'user',
      text: content,
      time: new Date().toLocaleTimeString('en-SG', { hour: '2-digit', minute: '2-digit' }),
    }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setTyping(true)

    try {
      const reply = await chatWithAI(activeRole, content)
      setMessages((prev) => [...prev, {
        id: Date.now() + 1,
        role: 'bot',
        text: reply,
        time: new Date().toLocaleTimeString('en-SG', { hour: '2-digit', minute: '2-digit' }),
      }])
    } catch {
      // Fallback to mock when API is unavailable
      setMessages((prev) => [...prev, {
        id: Date.now() + 1,
        role: 'bot',
        text: pickResponse(content),
        time: new Date().toLocaleTimeString('en-SG', { hour: '2-digit', minute: '2-digit' }),
      }])
    } finally {
      setTyping(false)
    }
  }

  return (
    <>
      {open && (
        <div
          ref={chatRef}
          className="fixed bottom-20 right-6 w-80 h-[480px] bg-white rounded-2xl shadow-xl border border-slate-200 flex flex-col z-50 slide-up"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 rounded-t-2xl bg-emerald-500">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center">
                <Sparkles size={14} className="text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white leading-tight">FinMind Assistant</p>
                <p className="text-xs text-emerald-100">Finance AI · Always on</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/20 transition-colors">
              <X size={15} className="text-white" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex items-end gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mb-0.5 ${msg.role === 'bot' ? 'bg-emerald-100' : 'bg-slate-100'}`}>
                  {msg.role === 'bot'
                    ? <Bot size={12} className="text-emerald-600" />
                    : <User size={12} className="text-slate-500" />}
                </div>
                <div className={`max-w-[82%] ${msg.role === 'user' ? 'items-end' : 'items-start'} flex flex-col gap-0.5`}>
                  <div className={`px-3 py-2 rounded-2xl text-xs leading-relaxed ${msg.role === 'user'
                    ? 'bg-emerald-500 text-white rounded-br-sm'
                    : 'bg-slate-50 text-slate-700 border border-slate-100 rounded-bl-sm'
                    }`}>
                    {renderText(msg.text)}
                  </div>
                  <span className="text-xs text-slate-300 px-1">{msg.time}</span>
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex items-end gap-2">
                <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                  <Bot size={12} className="text-emerald-600" />
                </div>
                <div className="bg-slate-50 border border-slate-100 px-3 py-2.5 rounded-2xl rounded-bl-sm">
                  <div className="flex gap-1 items-center h-3">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full dot-1" />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full dot-2" />
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full dot-3" />
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick questions */}
          {messages.length <= 1 && (
            <div className="px-3 pb-2 flex flex-wrap gap-1.5">
              {(QUICK_BY_ROLE[activeRole] || QUICK_BY_ROLE.employee).map((q) => (
                <button key={q} onClick={() => sendMessage(q)}
                  className="text-xs bg-emerald-50 hover:bg-emerald-100 text-emerald-600 px-2.5 py-1 rounded-full transition-colors">
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="px-3 py-3 border-t border-slate-100">
            <div className="flex items-center gap-2 bg-slate-50 rounded-xl px-3 py-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                placeholder="Ask me anything..."
                className="flex-1 bg-transparent text-xs text-slate-700 placeholder-slate-400 focus:outline-none"
              />
              <button
                onClick={() => sendMessage()}
                disabled={!input.trim() || typing}
                className="w-6 h-6 flex items-center justify-center bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-200 rounded-lg transition-colors"
              >
                <Send size={11} className="text-white" />
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 w-12 h-12 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center z-50"
      >
        {open
          ? <X size={20} />
          : <>
            <MessageCircle size={22} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-xs flex items-center justify-center font-bold">3</span>
          </>
        }
      </button>
    </>
  )
}