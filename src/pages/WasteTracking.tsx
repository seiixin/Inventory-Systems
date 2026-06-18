import { useState } from 'react'
import { wasteLog, inventoryItems } from '../data/mockData'
import { useApp } from '../context/AppContext'
import { IconSearch, IconScan, IconCheck } from '../components/Icons'

export default function WasteTracking() {
  const { role } = useApp()
  const [search, setSearch]       = useState('')
  const [ingredient, setIngredient] = useState('')
  const [qty, setQty]             = useState('')
  const [reason, setReason]       = useState('')
  const [entries, setEntries]     = useState(wasteLog)
  const [submitted, setSubmitted] = useState(false)

  const filtered = entries.filter(e =>
    e.item.toLowerCase().includes(search.toLowerCase()) ||
    e.reason.toLowerCase().includes(search.toLowerCase())
  )

  const handleLog = () => {
    if (!ingredient || !qty || !reason) return
    const unit = inventoryItems.find(i => i.name === ingredient)?.unit ?? 'unit'
    setEntries([{
      id: entries.length + 1,
      item: ingredient, qty: parseFloat(qty), unit, reason,
      date: new Date().toISOString().split('T')[0],
      loggedBy: role === 'admin' ? 'Admin' : 'Staff',
    }, ...entries])
    setIngredient(''); setQty(''); setReason('')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Form panel */}
        <div className="lg:col-span-1 bg-[#13151f] border border-white/6 rounded-2xl p-5">
          <p className="text-white font-semibold text-sm mb-0.5">Log Waste / Receive Stock</p>
          <p className="text-slate-600 text-xs mb-5">
            Logged as: <span className="text-slate-400">{role === 'admin' ? 'Admin' : 'Staff'}</span>
          </p>

          {submitted && (
            <div className="flex items-center gap-2 mb-4 px-3 py-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
              <IconCheck size={13} /> Entry logged successfully
            </div>
          )}

          <div className="flex flex-col gap-3">
            {/* Scan placeholder */}
            <button className="w-full py-2.5 rounded-xl border border-dashed border-white/10 text-slate-600 hover:border-violet-500/40 hover:text-violet-400 transition-all text-xs flex items-center justify-center gap-2">
              <IconScan size={14} /> Scan Barcode / QR Code
            </button>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-500 text-xs mb-1 block">Ingredient</label>
                <select
                  value={ingredient}
                  onChange={e => setIngredient(e.target.value)}
                  className="w-full bg-[#0d0f17] border border-white/8 rounded-lg px-3 py-2.5 text-white text-xs focus:outline-none focus:border-violet-500/50 transition-colors"
                >
                  <option value="">Select</option>
                  {inventoryItems.map(i => <option key={i.id} value={i.name}>{i.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-slate-500 text-xs mb-1 block">Qty Received</label>
                <input
                  type="number" min="0" value={qty}
                  onChange={e => setQty(e.target.value)}
                  placeholder="0"
                  className="w-full bg-[#0d0f17] border border-white/8 rounded-lg px-3 py-2.5 text-white text-xs focus:outline-none focus:border-violet-500/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="text-slate-500 text-xs mb-1 block">Supplier Info</label>
              <input
                type="text" placeholder="Optional"
                className="w-full bg-[#0d0f17] border border-white/8 rounded-lg px-3 py-2.5 text-white text-xs focus:outline-none focus:border-violet-500/50 transition-colors placeholder-slate-700"
              />
            </div>

            <div className="pt-1">
              <div className="h-px bg-white/6 mb-3" />
              <p className="text-slate-500 text-xs font-medium mb-2">Waste Details</p>

              <div className="flex flex-col gap-2.5">
                <div>
                  <label className="text-slate-500 text-xs mb-1 block">Reason</label>
                  <select
                    value={reason}
                    onChange={e => setReason(e.target.value)}
                    className="w-full bg-[#0d0f17] border border-white/8 rounded-lg px-3 py-2.5 text-white text-xs focus:outline-none focus:border-violet-500/50 transition-colors"
                  >
                    <option value="">Select reason</option>
                    {['Expired — Kitchen','Expired — Store','Spoiled — Delivery','Quality Degraded','Damaged','Other'].map(r => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <button
              onClick={handleLog}
              disabled={!ingredient || !qty || !reason}
              className="w-full py-2.5 bg-violet-600 hover:bg-violet-500 disabled:opacity-30 disabled:cursor-not-allowed text-white text-xs font-semibold rounded-xl transition-colors mt-1"
            >
              Log Waste Entry
            </button>
          </div>

          {/* Mini stock summary */}
          <div className="mt-5 pt-4 border-t border-white/6">
            <p className="text-slate-500 text-xs font-medium mb-3">Stock Quick View</p>
            <div className="space-y-2">
              {inventoryItems.slice(0, 6).map(i => (
                <div key={i.id} className="flex items-center gap-2.5">
                  <span className="text-slate-400 text-xs flex-1 truncate">{i.name}</span>
                  <div className="w-14 h-1 bg-white/6 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        i.qty === 0 ? 'bg-red-500' : i.qty <= i.reorder ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${Math.min(100, (i.qty / (i.reorder * 2)) * 100)}%` }}
                    />
                  </div>
                  <span className={`text-[10px] font-semibold w-6 text-right ${
                    i.qty === 0 ? 'text-red-400' : i.qty <= i.reorder ? 'text-amber-400' : 'text-emerald-400'
                  }`}>{i.qty}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Log table */}
        <div className="lg:col-span-2 bg-[#13151f] border border-white/6 rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-white/6 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div>
              <p className="text-white font-semibold text-sm">Waste Log & Analysis</p>
              <p className="text-slate-600 text-xs mt-0.5">{entries.length} total entries</p>
            </div>
            <div className="relative">
              <IconSearch size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" />
              <input
                type="text" placeholder="Search log..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="bg-[#0d0f17] border border-white/8 rounded-xl pl-9 pr-4 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/50 transition-colors w-full sm:w-auto"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/6">
                  <th className="text-left px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider">Item</th>
                  <th className="text-right px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider">Qty</th>
                  <th className="text-left px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider hidden sm:table-cell">Reason</th>
                  <th className="text-left px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider hidden md:table-cell">Date</th>
                  <th className="text-left px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider hidden lg:table-cell">By</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/4">
                {filtered.map(e => (
                  <tr key={e.id} className="hover:bg-white/3 transition-colors">
                    <td className="px-5 py-3.5">
                      <p className="text-white text-sm font-medium">{e.item}</p>
                      <p className="text-slate-600 text-[10px] sm:hidden truncate">{e.reason}</p>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <span className="text-rose-400 text-sm font-semibold">-{e.qty}</span>
                      <span className="text-slate-600 text-xs ml-1">{e.unit}</span>
                    </td>
                    <td className="px-5 py-3.5 text-slate-500 text-xs hidden sm:table-cell">{e.reason}</td>
                    <td className="px-5 py-3.5 text-slate-600 text-xs hidden md:table-cell">{e.date}</td>
                    <td className="px-5 py-3.5 text-slate-600 text-xs hidden lg:table-cell">{e.loggedBy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-16 text-slate-600 text-sm">No waste entries found.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
