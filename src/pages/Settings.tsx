import { useState } from 'react'
import { IconCheck } from '../components/Icons'

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={`w-10 h-[22px] rounded-full transition-colors relative shrink-0 ${checked ? 'bg-violet-600' : 'bg-white/10'}`}
    >
      <div className={`w-3.5 h-3.5 bg-white rounded-full absolute top-1 transition-transform ${checked ? 'translate-x-5' : 'translate-x-1'}`} />
    </button>
  )
}

export default function Settings() {
  const [businessName,      setBusinessName]      = useState('My Business')
  const [threshold,         setThreshold]         = useState('15')
  const [emailAlerts,       setEmailAlerts]       = useState(true)
  const [autoReorder,       setAutoReorder]       = useState(false)
  const [weeklyReport,      setWeeklyReport]      = useState(true)
  const [saved,             setSaved]             = useState(false)

  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 3000) }

  return (
    <div className="p-4 sm:p-6 max-w-2xl space-y-4">

      {saved && (
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium">
          <IconCheck size={14} /> Settings saved
        </div>
      )}

      {/* Business Info */}
      <section className="bg-[#13151f] border border-white/6 rounded-2xl p-5">
        <p className="text-white font-semibold text-sm mb-4">Business Information</p>
        <div className="flex flex-col gap-3">
          <div>
            <label className="text-slate-500 text-xs mb-1 block">Business Name</label>
            <input
              type="text" value={businessName}
              onChange={e => setBusinessName(e.target.value)}
              className="w-full bg-[#0d0f17] border border-white/8 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-violet-500/50 transition-colors"
            />
          </div>
          <div>
            <label className="text-slate-500 text-xs mb-1 block">Business Type</label>
            <select className="w-full bg-[#0d0f17] border border-white/8 rounded-lg px-3 py-2.5 text-slate-300 text-sm focus:outline-none focus:border-violet-500/50 transition-colors">
              {['Food & Beverage','Retail','Warehouse','Manufacturing'].map(t => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Inventory Preferences */}
      <section className="bg-[#13151f] border border-white/6 rounded-2xl p-5">
        <p className="text-white font-semibold text-sm mb-4">Inventory Preferences</p>
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-slate-500 text-xs mb-1 block">Low Stock Threshold (%)</label>
            <input
              type="number" value={threshold}
              onChange={e => setThreshold(e.target.value)}
              className="w-32 bg-[#0d0f17] border border-white/8 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-violet-500/50 transition-colors"
            />
            <p className="text-slate-600 text-xs mt-1.5">Items at or below this level will be flagged as Low Stock.</p>
          </div>

          {[
            { label: 'Email Alerts',             sub: 'Get notified when stock is low',         val: emailAlerts,  fn: () => setEmailAlerts(v => !v) },
            { label: 'Auto-Reorder Suggestions', sub: 'System suggests reorders on critical',   val: autoReorder,  fn: () => setAutoReorder(v => !v) },
            { label: 'Weekly Reports',            sub: 'Receive a weekly inventory summary',     val: weeklyReport, fn: () => setWeeklyReport(v => !v) },
          ].map(item => (
            <div key={item.label} className="flex items-center justify-between py-1">
              <div>
                <p className="text-slate-300 text-sm font-medium">{item.label}</p>
                <p className="text-slate-600 text-xs mt-0.5">{item.sub}</p>
              </div>
              <Toggle checked={item.val} onChange={item.fn} />
            </div>
          ))}
        </div>
      </section>

      {/* Stock Take */}
      <section className="bg-[#13151f] border border-white/6 rounded-2xl p-5">
        <p className="text-white font-semibold text-sm mb-4">Stock Take Schedule</p>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-slate-500 text-xs mb-1 block">Frequency</label>
            <select className="w-full bg-[#0d0f17] border border-white/8 rounded-lg px-3 py-2.5 text-slate-300 text-sm focus:outline-none focus:border-violet-500/50 transition-colors">
              {['Daily','Weekly','Bi-weekly','Monthly'].map(f => <option key={f}>{f}</option>)}
            </select>
          </div>
          <div>
            <label className="text-slate-500 text-xs mb-1 block">Next Scheduled</label>
            <input type="date" defaultValue="2026-06-25"
              className="w-full bg-[#0d0f17] border border-white/8 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-violet-500/50 transition-colors"
            />
          </div>
        </div>
      </section>

      <button
        onClick={save}
        className="px-6 py-2.5 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium rounded-xl transition-colors"
      >
        Save Settings
      </button>
    </div>
  )
}
