import { useApp } from '../context/AppContext'
import { alerts } from '../data/mockData'
import { useState } from 'react'
import { IconBell, IconMenu, IconAlertTriangle, IconInfo, IconX, IconShield, IconUser } from './Icons'

const pageTitles: Record<string, string> = {
  dashboard: 'Dashboard',
  inventory: 'Inventory',
  suppliers: 'Suppliers',
  orders:    'Purchase Orders',
  waste:     'Waste Tracking',
  reports:   'Reports',
  settings:  'Settings',
  receive:   'Receive Stock',
}

export default function Topbar() {
  const { activePage, role, setSidebarOpen, sidebarOpen } = useApp()
  const [showAlerts, setShowAlerts] = useState(false)
  const unreadCount = alerts.filter(a => a.type !== 'info').length

  return (
    <header className="h-[60px] bg-[#0d0f17] border-b border-white/6 flex items-center justify-between px-4 sm:px-5 shrink-0 sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg hover:bg-white/6 text-slate-500 hover:text-slate-300 transition-colors"
          aria-label="Toggle sidebar"
        >
          <IconMenu size={16} />
        </button>
        <h1 className="text-white font-semibold text-sm tracking-tight">
          {pageTitles[activePage] ?? activePage}
        </h1>
      </div>

      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Alerts */}
        <div className="relative">
          <button
            onClick={() => setShowAlerts(!showAlerts)}
            className="relative p-2 rounded-lg hover:bg-white/6 text-slate-500 hover:text-slate-300 transition-colors"
            aria-label="Alerts"
          >
            <IconBell size={16} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-violet-500" />
            )}
          </button>

          {showAlerts && (
            <div className="absolute right-0 top-12 w-76 bg-[#13151f] border border-white/10 rounded-xl shadow-[0_16px_48px_rgba(0,0,0,0.5)] overflow-hidden z-50">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/6">
                <p className="text-white text-sm font-semibold">Alerts</p>
                <div className="flex items-center gap-2">
                  {unreadCount > 0 && (
                    <span className="text-xs text-violet-400 font-medium bg-violet-500/15 px-2 py-0.5 rounded-full">{unreadCount} new</span>
                  )}
                  <button onClick={() => setShowAlerts(false)} className="text-slate-600 hover:text-slate-400 transition-colors">
                    <IconX size={14} />
                  </button>
                </div>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {alerts.map(a => (
                  <div key={a.id} className="flex gap-3 px-4 py-3 border-b border-white/4 hover:bg-white/3 transition-colors">
                    <span className={`shrink-0 mt-0.5 ${
                      a.type === 'critical' ? 'text-red-400' :
                      a.type === 'warning'  ? 'text-amber-400' : 'text-slate-500'
                    }`}>
                      {a.type === 'info' ? <IconInfo size={14} /> : <IconAlertTriangle size={14} />}
                    </span>
                    <div className="min-w-0">
                      <p className="text-slate-300 text-xs leading-snug">{a.message}</p>
                      <p className="text-slate-600 text-[10px] mt-0.5">{a.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="w-px h-4 bg-white/10 hidden sm:block" />

        {/* Avatar */}
        <div className="flex items-center gap-2.5 pl-1">
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${
            role === 'admin' ? 'bg-violet-600/20 text-violet-400' : 'bg-cyan-600/20 text-cyan-400'
          }`}>
            {role === 'admin' ? <IconShield size={14} /> : <IconUser size={14} />}
          </div>
          <span className="hidden sm:block text-slate-400 text-sm font-medium">
            {role === 'admin' ? 'Admin' : 'Staff'}
          </span>
        </div>
      </div>
    </header>
  )
}
