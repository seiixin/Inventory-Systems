import { useState } from 'react'
import { purchaseOrders } from '../data/mockData'
import { IconSearch, IconPlus, IconEye, IconCheck, IconX } from '../components/Icons'

const statusStyle: Record<string, string> = {
  Delivered: 'bg-emerald-500/15 text-emerald-400',
  Shipped:   'bg-cyan-500/15 text-cyan-400',
  Pending:   'bg-amber-500/15 text-amber-400',
}

const statusBar: Record<string, string> = {
  Delivered: 'bg-emerald-500 w-full',
  Shipped:   'bg-cyan-500 w-3/4',
  Pending:   'bg-amber-500 w-1/3',
}

export default function PurchaseOrders() {
  const [search, setSearch]       = useState('')
  const [statusFilter, setStatus] = useState('All')
  const [showModal, setShowModal] = useState(false)

  const filtered = purchaseOrders.filter(o => {
    const q = search.toLowerCase()
    return (
      (o.id.toLowerCase().includes(q) || o.supplier.toLowerCase().includes(q) || o.item.toLowerCase().includes(q)) &&
      (statusFilter === 'All' || o.status === statusFilter)
    )
  })

  return (
    <div className="p-4 sm:p-6">
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-2.5 mb-5">
        <div className="relative flex-1">
          <IconSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" />
          <input
            type="text"
            placeholder="Search by order ID, supplier, or item..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#13151f] border border-white/8 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/50 transition-colors"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={statusFilter}
            onChange={e => setStatus(e.target.value)}
            className="bg-[#13151f] border border-white/8 rounded-xl px-3 py-2.5 text-sm text-slate-400 focus:outline-none focus:border-violet-500/50 transition-colors"
          >
            {['All', 'Pending', 'Shipped', 'Delivered'].map(s => <option key={s}>{s}</option>)}
          </select>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium rounded-xl transition-colors whitespace-nowrap"
          >
            <IconPlus size={14} /> New Order
          </button>
        </div>
      </div>

      {/* Status summary */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        {[
          { label: 'Pending',   value: purchaseOrders.filter(o => o.status === 'Pending').length,   style: 'text-amber-400',   bar: 'bg-amber-500' },
          { label: 'Shipped',   value: purchaseOrders.filter(o => o.status === 'Shipped').length,   style: 'text-cyan-400',    bar: 'bg-cyan-500' },
          { label: 'Delivered', value: purchaseOrders.filter(o => o.status === 'Delivered').length, style: 'text-emerald-400', bar: 'bg-emerald-500' },
        ].map(s => (
          <div key={s.label} className="bg-[#13151f] border border-white/6 rounded-xl p-4 text-center">
            <p className={`text-2xl font-bold ${s.style}`}>{s.value}</p>
            <p className="text-slate-600 text-xs mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-[#13151f] border border-white/6 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/6">
                <th className="text-left px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider">Order ID</th>
                <th className="text-left px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider hidden sm:table-cell">Supplier</th>
                <th className="text-left px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider hidden md:table-cell">Item</th>
                <th className="text-right px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider hidden md:table-cell">Qty</th>
                <th className="text-right px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider">Total</th>
                <th className="text-left px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider hidden lg:table-cell">Progress</th>
                <th className="text-left px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider">Status</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-white/4">
              {filtered.map(o => (
                <tr key={o.id} className="hover:bg-white/3 transition-colors group">
                  <td className="px-5 py-3.5">
                    <p className="text-violet-400 font-mono text-xs font-semibold">{o.id}</p>
                    <p className="text-slate-600 text-[10px] sm:hidden">{o.supplier}</p>
                  </td>
                  <td className="px-5 py-3.5 text-slate-400 text-sm hidden sm:table-cell">{o.supplier}</td>
                  <td className="px-5 py-3.5 text-slate-500 text-sm hidden md:table-cell">{o.item}</td>
                  <td className="px-5 py-3.5 text-right text-slate-500 text-sm hidden md:table-cell">{o.qty}</td>
                  <td className="px-5 py-3.5 text-right text-white font-semibold text-sm">₱{o.total.toLocaleString()}</td>
                  <td className="px-5 py-3.5 hidden lg:table-cell">
                    <div className="w-24 h-1 bg-white/6 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${statusBar[o.status]}`} />
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusStyle[o.status]}`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 rounded-lg hover:bg-violet-500/12 text-slate-600 hover:text-violet-400 transition-colors" title="View">
                        <IconEye size={13} />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-emerald-500/12 text-slate-600 hover:text-emerald-400 transition-colors" title="Mark Delivered">
                        <IconCheck size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-16 text-slate-600 text-sm">No orders found.</div>
          )}
        </div>
        <div className="px-5 py-3 border-t border-white/6 flex items-center justify-between">
          <span className="text-slate-600 text-xs">{filtered.length} of {purchaseOrders.length} orders</span>
          <span className="text-slate-500 text-xs font-semibold">
            Total: ₱{filtered.reduce((s, o) => s + o.total, 0).toLocaleString()}
          </span>
        </div>
      </div>

      {/* New Order Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-[#13151f] border border-white/10 rounded-2xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-white font-semibold text-base">Create Purchase Order</h3>
                <p className="text-slate-600 text-xs mt-0.5">Fill in order details</p>
              </div>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-white/6 text-slate-600 hover:text-slate-300 transition-colors">
                <IconX size={15} />
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { label: 'Supplier', type: 'text' },
                { label: 'Item / Ingredient', type: 'text' },
                { label: 'Quantity', type: 'number' },
                { label: 'Unit Cost (₱)', type: 'number' },
                { label: 'Expected Delivery', type: 'date' },
              ].map(f => (
                <div key={f.label}>
                  <label className="text-slate-500 text-xs mb-1 block">{f.label}</label>
                  <input type={f.type} className="w-full bg-[#0d0f17] border border-white/8 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-violet-500/50 transition-colors" />
                </div>
              ))}
              <div>
                <label className="text-slate-500 text-xs mb-1 block">Notes</label>
                <textarea rows={2} className="w-full bg-[#0d0f17] border border-white/8 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-violet-500/50 transition-colors resize-none" />
              </div>
            </div>
            <div className="flex gap-2.5 mt-5">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl border border-white/8 text-slate-400 hover:bg-white/4 text-sm transition-colors">Cancel</button>
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-colors">Submit Order</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
