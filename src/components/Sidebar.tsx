import { useApp } from '../context/AppContext'
import {
  IconBox, IconLayoutDash, IconTruck, IconClipboard,
  IconTrash, IconBarChart, IconSettings, IconLogOut,
  IconPackageIn, IconShield, IconUser
} from './Icons'

const adminNav = [
  { id: 'dashboard', label: 'Dashboard',      Icon: IconLayoutDash },
  { id: 'inventory', label: 'Inventory',       Icon: IconBox },
  { id: 'suppliers', label: 'Suppliers',       Icon: IconTruck },
  { id: 'orders',    label: 'Purchase Orders', Icon: IconClipboard },
  { id: 'waste',     label: 'Waste Tracking',  Icon: IconTrash },
  { id: 'reports',   label: 'Reports',         Icon: IconBarChart },
  { id: 'settings',  label: 'Settings',        Icon: IconSettings },
]

const userNav = [
  { id: 'dashboard', label: 'Dashboard',      Icon: IconLayoutDash },
  { id: 'inventory', label: 'View Inventory',  Icon: IconBox },
  { id: 'receive',   label: 'Receive Stock',   Icon: IconPackageIn },
  { id: 'waste',     label: 'Log Waste',       Icon: IconTrash },
]

export default function Sidebar() {
  const { role, activePage, setActivePage, logout, sidebarOpen, setSidebarOpen } = useApp()
  const nav = role === 'admin' ? adminNav : userNav

  return (
    <>
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-screen z-30 flex flex-col bg-[#0d0f17] border-r border-white/6 transition-all duration-300 ease-in-out
          ${sidebarOpen ? 'w-56' : 'w-0 lg:w-[60px] overflow-hidden'}`}
      >
        {/* Brand */}
        <div className={`flex items-center h-[60px] border-b border-white/6 shrink-0 ${sidebarOpen ? 'gap-3 px-4' : 'justify-center px-0'}`}>
          <div className="w-8 h-8 shrink-0 rounded-lg bg-violet-600 flex items-center justify-center shadow-[0_0_16px_rgba(139,92,246,0.4)]">
            <IconBox className="text-white" size={15} />
          </div>
          {sidebarOpen && (
            <div className="min-w-0">
              <p className="text-white font-bold text-sm tracking-tight truncate">InvTrack</p>
              <p className="text-slate-600 text-[10px] truncate">Sihyu IT Solutions</p>
            </div>
          )}
        </div>

        {/* Role badge */}
        {sidebarOpen && (
          <div className="px-3 pt-4 pb-2 shrink-0">
            <div className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium ${
              role === 'admin'
                ? 'bg-violet-500/10 text-violet-400 border border-violet-500/15'
                : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/15'
            }`}>
              {role === 'admin' ? <IconShield size={13} /> : <IconUser size={13} />}
              {role === 'admin' ? 'Administrator' : 'Staff'}
            </div>
          </div>
        )}

        {!sidebarOpen && <div className="h-4 shrink-0" />}

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-2 py-1 space-y-0.5">
          {nav.map(({ id, label, Icon }) => {
            const active = activePage === id
            return (
              <button
                key={id}
                onClick={() => { setActivePage(id); if (window.innerWidth < 1024) setSidebarOpen(false) }}
                title={!sidebarOpen ? label : undefined}
                className={`w-full flex items-center rounded-lg text-sm transition-all duration-150 group
                  ${sidebarOpen ? 'gap-3 px-3 py-2.5' : 'justify-center py-3 px-0'}
                  ${active
                    ? 'bg-violet-600/15 text-violet-300'
                    : 'text-slate-500 hover:bg-white/5 hover:text-slate-300'
                  }`}
              >
                <Icon
                  size={16}
                  className={`shrink-0 ${active ? 'text-violet-400' : 'text-current'}`}
                />
                {sidebarOpen && <span className="truncate font-medium">{label}</span>}
                {sidebarOpen && active && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-violet-400 shrink-0" />
                )}
              </button>
            )
          })}
        </nav>

        {/* Divider */}
        <div className="mx-3 h-px bg-white/6 shrink-0" />

        {/* Logout */}
        <div className="px-2 py-3 shrink-0">
          <button
            onClick={logout}
            title={!sidebarOpen ? 'Logout' : undefined}
            className={`w-full flex items-center rounded-lg text-sm text-slate-600 hover:bg-red-500/8 hover:text-red-400 transition-all duration-150
              ${sidebarOpen ? 'gap-3 px-3 py-2.5' : 'justify-center py-3 px-0'}`}
          >
            <IconLogOut size={16} className="shrink-0" />
            {sidebarOpen && <span className="font-medium">Logout</span>}
          </button>
        </div>
      </aside>
    </>
  )
}
