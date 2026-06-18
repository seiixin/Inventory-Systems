import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts'
import { inventoryItems, wasteLog } from '../data/mockData'
import { IconBarChart, IconTrendingUp, IconBox, IconTrash } from '../components/Icons'

const catData = ['Meat','Bakery','Produce','Dairy','Condiments','Oils'].map(cat => ({
  category: cat,
  items: inventoryItems.filter(i => i.category === cat).length,
  value: inventoryItems.filter(i => i.category === cat).reduce((s, i) => s + i.qty * i.unitCost, 0),
}))

const wasteByItem = wasteLog.reduce<Record<string, number>>((acc, e) => {
  acc[e.item] = (acc[e.item] ?? 0) + e.qty; return acc
}, {})
const wasteData = Object.entries(wasteByItem).map(([name, qty]) => ({ name, qty }))

const PIE_COLORS = ['#8b5cf6','#06b6d4','#f59e0b','#10b981','#f43f5e','#64748b']
const totalValue = inventoryItems.reduce((s, i) => s + i.qty * i.unitCost, 0)

const ttStyle = { background: '#13151f', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#e2e8f0', fontSize: 12 }

export default function Reports() {
  const kpis = [
    { label: 'Total Stock Value',  value: `₱${totalValue.toLocaleString()}`, Icon: IconTrendingUp, color: 'text-violet-400', bg: 'bg-violet-500/10', border: 'border-violet-500/15' },
    { label: 'Total Waste Logged', value: `${wasteLog.reduce((s,e) => s+e.qty, 0)} units`, Icon: IconTrash, color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/15' },
    { label: 'Avg. Stock Level',   value: `${Math.round(inventoryItems.reduce((s,i) => s+i.qty, 0)/inventoryItems.length)} units`, Icon: IconBox, color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/15' },
    { label: 'Categories Tracked', value: '6', Icon: IconBarChart, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/15' },
  ]

  return (
    <div className="p-4 sm:p-6 space-y-5">
      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {kpis.map(({ label, value, Icon, color, bg, border }) => (
          <div key={label} className={`bg-[#13151f] border ${border} rounded-2xl p-4 sm:p-5`}>
            <div className={`inline-flex w-9 h-9 rounded-xl ${bg} items-center justify-center ${color} mb-4`}>
              <Icon size={16} />
            </div>
            <p className="text-xl font-bold text-white tracking-tight">{value}</p>
            <p className="text-slate-500 text-xs mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Stock Value by Category */}
        <div className="bg-[#13151f] border border-white/6 rounded-2xl p-5">
          <p className="text-white font-semibold text-sm mb-1">Stock Value by Category</p>
          <p className="text-slate-600 text-xs mb-4">Estimated in ₱</p>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={catData} margin={{ top: 0, right: 5, left: -15, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff06" />
              <XAxis dataKey="category" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={ttStyle} formatter={(val) => [`₱${Number(val).toLocaleString()}`, 'Value']} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
              <Bar dataKey="value" fill="#8b5cf6" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Waste by Ingredient */}
        <div className="bg-[#13151f] border border-white/6 rounded-2xl p-5">
          <p className="text-white font-semibold text-sm mb-1">Waste by Ingredient</p>
          <p className="text-slate-600 text-xs mb-4">Total units logged as wasted</p>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={wasteData} layout="vertical" margin={{ top: 0, right: 5, left: 65, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff06" />
              <XAxis type="number" tick={{ fill: '#475569', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis dataKey="name" type="category" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} width={65} />
              <Tooltip contentStyle={ttStyle} formatter={(val) => [val, 'Units Wasted']} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
              <Bar dataKey="qty" fill="#f43f5e" radius={[0, 5, 5, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Distribution Pie */}
        <div className="bg-[#13151f] border border-white/6 rounded-2xl p-5">
          <p className="text-white font-semibold text-sm mb-1">Stock Distribution</p>
          <p className="text-slate-600 text-xs mb-4">By category (item count)</p>
          <ResponsiveContainer width="100%" height={210}>
            <PieChart>
              <Pie data={catData} dataKey="items" nameKey="category" cx="50%" cy="50%" outerRadius={75} innerRadius={35}>
                {catData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} strokeWidth={0} />)}
              </Pie>
              <Tooltip contentStyle={ttStyle} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#64748b' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Status breakdown */}
        <div className="bg-[#13151f] border border-white/6 rounded-2xl p-5">
          <p className="text-white font-semibold text-sm mb-1">Status Breakdown</p>
          <p className="text-slate-600 text-xs mb-5">Current stock health overview</p>
          <div className="space-y-3.5">
            {[
              { label: 'In Stock',      count: inventoryItems.filter(i => i.status === 'In Stock').length,      bar: 'bg-emerald-500', text: 'text-emerald-400' },
              { label: 'Low Stock',     count: inventoryItems.filter(i => i.status === 'Low Stock').length,     bar: 'bg-amber-500',   text: 'text-amber-400' },
              { label: 'Critical',      count: inventoryItems.filter(i => i.status === 'Critical').length,      bar: 'bg-orange-500',  text: 'text-orange-400' },
              { label: 'Out of Stock',  count: inventoryItems.filter(i => i.status === 'Out of Stock').length,  bar: 'bg-red-500',     text: 'text-red-400' },
            ].map(s => (
              <div key={s.label} className="flex items-center gap-3">
                <span className={`text-sm font-bold w-4 text-right shrink-0 ${s.text}`}>{s.count}</span>
                <span className="text-slate-500 text-xs w-20 shrink-0">{s.label}</span>
                <div className="flex-1 h-1.5 bg-white/6 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${s.bar}`} style={{ width: `${(s.count / inventoryItems.length) * 100}%` }} />
                </div>
                <span className="text-slate-600 text-xs w-7 text-right shrink-0">
                  {Math.round((s.count / inventoryItems.length) * 100)}%
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-white/6">
            <p className="text-slate-500 text-xs font-medium mb-3">Items Needing Reorder</p>
            <div className="space-y-2">
              {inventoryItems.filter(i => i.qty <= i.reorder).map(i => (
                <div key={i.id} className="flex items-center justify-between">
                  <span className="text-slate-400 text-xs">{i.name}</span>
                  <span className="text-rose-400 text-xs font-semibold">{i.qty}/{i.reorder} {i.unit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
