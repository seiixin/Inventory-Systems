import { useState } from 'react'
import { inventoryItems } from '../data/mockData'
import { IconScan, IconCheck, IconPackageIn } from '../components/Icons'

export default function ReceiveStock() {
  const [ingredient, setIngredient] = useState('')
  const [qty, setQty]               = useState('')
  const [supplier, setSupplier]     = useState('')
  const [note, setNote]             = useState('')
  const [submitted, setSubmitted]   = useState(false)
  const [log, setLog]               = useState<{ item: string; qty: string; supplier: string; date: string }[]>([])

  const handleSubmit = () => {
    if (!ingredient || !qty) return
    setLog([{ item: ingredient, qty, supplier, date: new Date().toLocaleDateString() }, ...log])
    setIngredient(''); setQty(''); setSupplier(''); setNote('')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="p-4 sm:p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 max-w-4xl">

        {/* Form */}
        <div className="bg-[#13151f] border border-white/6 rounded-2xl p-5">
          <p className="text-white font-semibold text-sm mb-0.5">Receive Stock</p>
          <p className="text-slate-600 text-xs mb-5">Log incoming inventory from a delivery.</p>

          {submitted && (
            <div className="flex items-center gap-2 mb-4 px-3 py-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
              <IconCheck size={13} /> Receipt logged successfully
            </div>
          )}

          <button className="w-full py-2.5 mb-4 rounded-xl border border-dashed border-white/10 text-slate-600 hover:border-cyan-500/40 hover:text-cyan-400 transition-all text-xs flex items-center justify-center gap-2">
            <IconScan size={14} /> Scan Barcode / QR Code
          </button>

          <div className="flex flex-col gap-3">
            <div>
              <label className="text-slate-500 text-xs mb-1 block">Ingredient <span className="text-rose-500">*</span></label>
              <select
                value={ingredient}
                onChange={e => setIngredient(e.target.value)}
                className="w-full bg-[#0d0f17] border border-white/8 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-violet-500/50 transition-colors"
              >
                <option value="">Select ingredient</option>
                {inventoryItems.map(i => <option key={i.id} value={i.name}>{i.name}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-slate-500 text-xs mb-1 block">Qty Received <span className="text-rose-500">*</span></label>
                <input
                  type="number" min="1" value={qty}
                  onChange={e => setQty(e.target.value)}
                  placeholder="0"
                  className="w-full bg-[#0d0f17] border border-white/8 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-violet-500/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-slate-500 text-xs mb-1 block">Unit</label>
                <input
                  readOnly
                  value={ingredient ? (inventoryItems.find(i => i.name === ingredient)?.unit ?? '') : ''}
                  placeholder="—"
                  className="w-full bg-[#0a0c12] border border-white/6 rounded-lg px-3 py-2.5 text-slate-600 text-sm cursor-not-allowed"
                />
              </div>
            </div>

            <div>
              <label className="text-slate-500 text-xs mb-1 block">Supplier</label>
              <input
                type="text" value={supplier}
                onChange={e => setSupplier(e.target.value)}
                placeholder="Optional"
                className="w-full bg-[#0d0f17] border border-white/8 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-violet-500/50 transition-colors placeholder-slate-700"
              />
            </div>

            <div>
              <label className="text-slate-500 text-xs mb-1 block">Notes</label>
              <textarea
                value={note} onChange={e => setNote(e.target.value)}
                rows={3} placeholder="Delivery notes..."
                className="w-full bg-[#0d0f17] border border-white/8 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-violet-500/50 transition-colors resize-none placeholder-slate-700"
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={!ingredient || !qty}
              className="w-full py-3 bg-violet-600 hover:bg-violet-500 disabled:opacity-30 disabled:cursor-not-allowed text-white text-sm font-medium rounded-xl transition-colors"
            >
              Confirm Receipt
            </button>
          </div>
        </div>

        {/* Receipt log */}
        <div className="bg-[#13151f] border border-white/6 rounded-2xl p-5">
          <p className="text-white font-semibold text-sm mb-4">Today's Receipts</p>
          {log.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3 text-slate-600">
              <div className="w-12 h-12 rounded-xl bg-white/4 border border-white/6 flex items-center justify-center">
                <IconPackageIn size={20} className="text-slate-600" />
              </div>
              <div className="text-center">
                <p className="text-sm">No receipts yet</p>
                <p className="text-xs mt-0.5">Use the form to log incoming stock</p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {log.map((entry, i) => (
                <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-white/4 border border-white/6">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/15 flex items-center justify-center text-emerald-400 shrink-0">
                    <IconPackageIn size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium">{entry.item}</p>
                    <p className="text-emerald-400 text-xs">+{entry.qty} units received</p>
                    {entry.supplier && <p className="text-slate-600 text-xs">From: {entry.supplier}</p>}
                  </div>
                  <span className="text-slate-600 text-xs shrink-0">{entry.date}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
