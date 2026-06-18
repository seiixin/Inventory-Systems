import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { inventoryItems, purchaseOrders, depletionTrends, alerts } from '../data/mockData'
import { useApp } from '../context/AppContext'
import { IconBox, IconDollarSign, IconAlertTriangle, IconTrash, IconChevronRight, IconAlertTriangle as IconWarn, IconInfo } from '../components/Icons'

const statCards = [
  { label: 'Total Items',       value: '12',       sub: 'SKUs tracked',        Icon: IconBox,          color: 'text-violet-400',  bg: 'bg-violet-500/10', border: 'border-violet-500/15' },
  { label: 'Ingredient Value',  value: '₱48,250',  sub: 'Est. stock value',    Icon: IconDollarSign,   color: 'text-emerald-400', bg: 'bg-emerald-500/10',border: 'border-emerald-500/15' },
  { label: 'Low / Critical',    value: '3',         sub: 'Need reorder',        Icon: IconAlertTriangle,color: 'text-amber-400',   bg: 'bg-amber-500/10',  border: 'border-amber-500/15' },
  { label: 'Avg. Weekly Waste', value: '40%',       sub: 'Of avg. weekly use',  Icon: IconTrash,        color: 'text-rose-400',    bg: 'bg-rose-500/10',   border: 'border-rose-500/15' },
]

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

export default function Dashboard() {
  const { setActivePage } = useApp()
  const lowStock    = inventoryItems.filter(i => i.status !== 'In Stock')
  const recentOrders = purchaseOrders.slice(0, 4)

  return (
    <div className="p-4 sm:p-6 space-y-5">

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {statCards.map(({ label, value, sub, Icon, color, bg, border }) => (
          <div key={label} className={`bg-[#13151f] border ${border} rounded-2xl p-4 sm:p-5`}>
            <div className={`inline-flex w-9 h-9 rounded-xl ${bg} items-center justify-center ${color} mb-4`}>
              <Icon size={16} />
            </div>
            <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
            <p className="text-slate-400 text-xs mt-0.5 font-medium">{label}</p>
            <p className="text-slate-600 text-[10px] mt-0.5">{sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 sm:gap-5">
        {/* Chart */}
        <div className="xl:col-span-2 bg-[#13151f] border border-white/6 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-white font-semibold text-sm">Ingredient Depletion Trends</h3>
              <p className="text-slate-600 text-xs mt-0.5">Last 8 months</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={depletionTrends} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
              <defs>
                {[
                  { id: 'beef',     color: '#8b5cf6' },
                  { id: 'buns',     color: '#06b6d4' },
                  { id: 'potatoes', color: '#f59e0b' },
                ].map(({ id, color }) => (
                  <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor={color} stopOpacity={0.25} />
                    <stop offset="95%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff06" />
              <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#1e2130', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#e2e8f0', fontSize: 12 }}
                cursor={{ stroke: 'rgba(255,255,255,0.06)' }}
              />
              <Legend wrapperStyle={{ fontSize: 11, color: '#64748b', paddingTop: 12 }} />
              <Area type="monotone" dataKey="beef"     name="Beef"     stroke="#8b5cf6" fill="url(#beef)"     strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="buns"     name="Buns"     stroke="#06b6d4" fill="url(#buns)"     strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="potatoes" name="Potatoes" stroke="#f59e0b" fill="url(#potatoes)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-4">
          {/* Stock Take */}
          <div className="bg-[#13151f] border border-white/6 rounded-2xl p-4">
            <p className="text-white text-sm font-semibold mb-2">Stock Take Schedule</p>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-emerald-400 text-xs font-medium">Active</span>
            </div>
            <p className="text-slate-500 text-xs">Next: Jun 25, 2026 · Weekly</p>
          </div>

          {/* Alerts */}
          <div className="bg-[#13151f] border border-white/6 rounded-2xl p-4 flex-1">
            <p className="text-white text-sm font-semibold mb-3">Recent Alerts</p>
            <div className="space-y-3">
              {alerts.slice(0, 3).map(a => (
                <div key={a.id} className="flex gap-2.5 items-start">
                  <span className={`shrink-0 mt-0.5 ${
                    a.type === 'critical' ? 'text-red-400' :
                    a.type === 'warning'  ? 'text-amber-400' : 'text-slate-600'
                  }`}>
                    {a.type === 'info' ? <IconInfo size={13} /> : <IconWarn size={13} />}
                  </span>
                  <div>
                    <p className="text-slate-300 text-xs leading-snug">{a.message}</p>
                    <p className="text-slate-600 text-[10px] mt-0.5">{a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        {/* Purchase Orders */}
        <div className="bg-[#13151f] border border-white/6 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-white font-semibold text-sm">Supplier Order Status</p>
            <button
              onClick={() => setActivePage('orders')}
              className="flex items-center gap-1 text-violet-400 text-xs hover:text-violet-300 transition-colors"
            >
              View all <IconChevronRight size={12} />
            </button>
          </div>
          <div className="space-y-3">
            {recentOrders.map(o => (
              <div key={o.id} className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-slate-300 text-xs font-medium font-mono">{o.id}</p>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusStyle[o.status]}`}>
                      {o.status}
                    </span>
                  </div>
                  <div className="h-1 bg-white/6 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${statusBar[o.status]}`} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low stock */}
        <div className="bg-[#13151f] border border-white/6 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-white font-semibold text-sm">Low Stock Items</p>
            <button
              onClick={() => setActivePage('inventory')}
              className="flex items-center gap-1 text-violet-400 text-xs hover:text-violet-300 transition-colors"
            >
              View all <IconChevronRight size={12} />
            </button>
          </div>
          <div className="space-y-2.5">
            {lowStock.map(item => (
              <div key={item.id} className="flex items-center gap-3">
                <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  item.status === 'Out of Stock' ? 'bg-red-500' :
                  item.status === 'Critical'     ? 'bg-orange-500' : 'bg-amber-500'
                }`} />
                <span className="flex-1 text-slate-300 text-xs truncate">{item.name}</span>
                <span className="text-slate-500 text-xs shrink-0">{item.qty} {item.unit}</span>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                  item.status === 'Out of Stock' ? 'bg-red-500/15 text-red-400' :
                  item.status === 'Critical'     ? 'bg-orange-500/15 text-orange-400' :
                                                    'bg-amber-500/15 text-amber-400'
                }`}>{item.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
