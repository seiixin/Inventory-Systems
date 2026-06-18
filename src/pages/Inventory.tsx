import { useState } from 'react'
import { inventoryItems, categories } from '../data/mockData'
import { useApp } from '../context/AppContext'
import { IconSearch, IconPlus, IconEdit, IconTrash, IconX } from '../components/Icons'

const statusStyle: Record<string, string> = {
  'In Stock':     'bg-emerald-500/15 text-emerald-400',
  'Low Stock':    'bg-amber-500/15 text-amber-400',
  'Critical':     'bg-orange-500/15 text-orange-400',
  'Out of Stock': 'bg-red-500/15 text-red-400',
}

export default function Inventory() {
  const { role } = useApp()
  const [search, setSearch]       = useState('')
  const [category, setCategory]   = useState('All')
  const [statusFilter, setStatus] = useState('All')
  const [showModal, setShowModal] = useState(false)

  const filtered = inventoryItems.filter(i => {
    const q = search.toLowerCase()
    return (
      (i.name.toLowerCase().includes(q) || i.supplier.toLowerCase().includes(q)) &&
      (category === 'All'     || i.category === category) &&
      (statusFilter === 'All' || i.status   === statusFilter)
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
            placeholder="Search items or supplier..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#13151f] border border-white/8 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/50 transition-colors"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
            className="bg-[#13151f] border border-white/8 rounded-xl px-3 py-2.5 text-sm text-slate-400 focus:outline-none focus:border-violet-500/50 transition-colors"
          >
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
          <select
            value={statusFilter}
            onChange={e => setStatus(e.target.value)}
            className="bg-[#13151f] border border-white/8 rounded-xl px-3 py-2.5 text-sm text-slate-400 focus:outline-none focus:border-violet-500/50 transition-colors"
          >
            {['All','In Stock','Low Stock','Critical','Out of Stock'].map(s => <option key={s}>{s}</option>)}
          </select>
          {role === 'admin' && (
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium rounded-xl transition-colors"
            >
              <IconPlus size={14} /> Add Item
            </button>
          )}
        </div>
      </div>

      {/* Summary chips */}
      <div className="flex flex-wrap gap-2 mb-5">
        {[
          { label: 'All',          count: inventoryItems.length,                                                   style: 'bg-white/5 text-slate-400 border-white/8' },
          { label: 'In Stock',     count: inventoryItems.filter(i => i.status === 'In Stock').length,              style: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/15' },
          { label: 'Low Stock',    count: inventoryItems.filter(i => i.status === 'Low Stock').length,             style: 'bg-amber-500/10 text-amber-400 border-amber-500/15' },
          { label: 'Out of Stock', count: inventoryItems.filter(i => i.status === 'Out of Stock').length,          style: 'bg-red-500/10 text-red-400 border-red-500/15' },
        ].map(s => (
          <button
            key={s.label}
            onClick={() => setStatus(s.label === 'All' ? 'All' : s.label)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${s.style}`}
          >
            {s.label} <span className="opacity-70">{s.count}</span>
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-[#13151f] border border-white/6 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/6">
                <th className="text-left px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider">Item</th>
                <th className="text-left px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider hidden sm:table-cell">Category</th>
                <th className="text-right px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider">Qty</th>
                <th className="text-right px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider hidden md:table-cell">Reorder</th>
                <th className="text-right px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider hidden lg:table-cell">Unit Cost</th>
                <th className="text-left px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider hidden lg:table-cell">Supplier</th>
                <th className="text-left px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider hidden xl:table-cell">Expiry</th>
                <th className="text-left px-5 py-3 text-slate-600 text-xs font-medium uppercase tracking-wider">Status</th>
                {role === 'admin' && <th className="px-5 py-3" />}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/4">
              {filtered.map(item => (
                <tr key={item.id} className="hover:bg-white/3 transition-colors group">
                  <td className="px-5 py-3.5">
                    <p className="text-white text-sm font-medium">{item.name}</p>
                    <p className="text-slate-600 text-xs sm:hidden">{item.category}</p>
                  </td>
                  <td className="px-5 py-3.5 text-slate-500 text-sm hidden sm:table-cell">{item.category}</td>
                  <td className="px-5 py-3.5 text-right">
                    <span className={`text-sm font-semibold ${
                      item.qty === 0 ? 'text-red-400' : item.qty <= item.reorder ? 'text-amber-400' : 'text-white'
                    }`}>{item.qty}</span>
                    <span className="text-slate-600 text-xs ml-1">{item.unit}</span>
                  </td>
                  <td className="px-5 py-3.5 text-right text-slate-600 text-xs hidden md:table-cell">{item.reorder} {item.unit}</td>
                  <td className="px-5 py-3.5 text-right text-slate-500 text-sm hidden lg:table-cell">₱{item.unitCost}</td>
                  <td className="px-5 py-3.5 text-slate-500 text-sm hidden lg:table-cell">{item.supplier}</td>
                  <td className="px-5 py-3.5 text-slate-600 text-xs hidden xl:table-cell">{item.expiry}</td>
                  <td className="px-5 py-3.5">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap ${statusStyle[item.status]}`}>
                      {item.status}
                    </span>
                  </td>
                  {role === 'admin' && (
                    <td className="px-5 py-3.5">
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 rounded-lg hover:bg-violet-500/15 text-slate-600 hover:text-violet-400 transition-colors">
                          <IconEdit size={13} />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-red-500/15 text-slate-600 hover:text-red-400 transition-colors">
                          <IconTrash size={13} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-16 text-slate-600 text-sm">No items match your filters.</div>
          )}
        </div>
        <div className="px-5 py-3 border-t border-white/6 text-slate-600 text-xs">
          {filtered.length} of {inventoryItems.length} items
        </div>
      </div>

      {/* Add Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-[#13151f] border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-[0_24px_80px_rgba(0,0,0,0.5)]" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-white font-semibold text-base">Add New Item</h3>
                <p className="text-slate-600 text-xs mt-0.5">Fill in the details below</p>
              </div>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-white/6 text-slate-600 hover:text-slate-300 transition-colors">
                <IconX size={15} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Item Name', col: 2 }, { label: 'Category', col: 1 }, { label: 'Unit', col: 1 },
                { label: 'Quantity', col: 1 }, { label: 'Reorder Level', col: 1 },
                { label: 'Unit Cost (₱)', col: 1 }, { label: 'Supplier', col: 1 },
                { label: 'Expiry Date', col: 2, type: 'date' },
              ].map(f => (
                <div key={f.label} className={f.col === 2 ? 'col-span-2' : ''}>
                  <label className="text-slate-500 text-xs mb-1 block">{f.label}</label>
                  <input
                    type={f.type ?? 'text'}
                    className="w-full bg-[#0d0f17] border border-white/8 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-violet-500/50 transition-colors placeholder-slate-700"
                  />
                </div>
              ))}
            </div>
            <div className="flex gap-2.5 mt-5">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl border border-white/8 text-slate-400 hover:bg-white/4 text-sm transition-colors">Cancel</button>
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-colors">Add Item</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
