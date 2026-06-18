import { useState } from 'react'
import { suppliers } from '../data/mockData'
import { IconSearch, IconPlus, IconEdit, IconPhone, IconMail, IconStar, IconX, IconTruck } from '../components/Icons'

export default function Suppliers() {
  const [search, setSearch]   = useState('')
  const [showModal, setShowModal] = useState(false)

  const filtered = suppliers.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row gap-2.5 mb-5">
        <div className="relative flex-1">
          <IconSearch size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" />
          <input
            type="text"
            placeholder="Search suppliers..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#13151f] border border-white/8 rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-violet-500/50 transition-colors"
          />
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium rounded-xl transition-colors whitespace-nowrap"
        >
          <IconPlus size={14} /> Add Supplier
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(s => (
          <div
            key={s.id}
            className="bg-[#13151f] border border-white/6 rounded-2xl p-5 hover:border-violet-500/25 transition-all duration-200 group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-violet-600/10 border border-violet-500/15 flex items-center justify-center text-violet-400">
                  <IconTruck size={16} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{s.name}</p>
                  <p className="text-slate-600 text-xs">{s.category}</p>
                </div>
              </div>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                s.status === 'Active'
                  ? 'bg-emerald-500/15 text-emerald-400'
                  : 'bg-slate-500/15 text-slate-500'
              }`}>{s.status}</span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2.5 text-xs text-slate-500">
                <IconPhone size={12} className="shrink-0 text-slate-600" />
                <span>{s.contact}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-500">
                <IconMail size={12} className="shrink-0 text-slate-600" />
                <span className="truncate">{s.email}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-white/5">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <IconStar
                    key={i}
                    size={11}
                    className={i < s.rating ? 'text-amber-400' : 'text-slate-700'}
                  />
                ))}
              </div>
              <div className="flex gap-1">
                <button className="p-1.5 rounded-lg hover:bg-violet-500/12 text-slate-600 hover:text-violet-400 transition-colors">
                  <IconEdit size={13} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-[#13151f] border border-white/10 rounded-2xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-white font-semibold text-base">Add Supplier</h3>
                <p className="text-slate-600 text-xs mt-0.5">Fill in supplier details</p>
              </div>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-white/6 text-slate-600 hover:text-slate-300 transition-colors">
                <IconX size={15} />
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { label: 'Supplier Name', type: 'text' },
                { label: 'Category',      type: 'text' },
                { label: 'Contact Number',type: 'tel' },
                { label: 'Email Address', type: 'email' },
              ].map(f => (
                <div key={f.label}>
                  <label className="text-slate-500 text-xs mb-1 block">{f.label}</label>
                  <input type={f.type} className="w-full bg-[#0d0f17] border border-white/8 rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-violet-500/50 transition-colors" />
                </div>
              ))}
            </div>
            <div className="flex gap-2.5 mt-5">
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl border border-white/8 text-slate-400 hover:bg-white/4 text-sm transition-colors">Cancel</button>
              <button onClick={() => setShowModal(false)} className="flex-1 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-colors">Save Supplier</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
