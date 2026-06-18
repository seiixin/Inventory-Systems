import { createContext, useContext, useState, type ReactNode } from 'react'

type Role = 'admin' | 'user' | null

interface AppCtx {
  role: Role
  login: (r: 'admin' | 'user') => void
  logout: () => void
  activePage: string
  setActivePage: (p: string) => void
  sidebarOpen: boolean
  setSidebarOpen: (v: boolean) => void
}

const Ctx = createContext<AppCtx>({} as AppCtx)

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>(null)
  const [activePage, setActivePage] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const login = (r: 'admin' | 'user') => { setRole(r); setActivePage('dashboard') }
  const logout = () => { setRole(null); setActivePage('dashboard') }

  return (
    <Ctx.Provider value={{ role, login, logout, activePage, setActivePage, sidebarOpen, setSidebarOpen }}>
      {children}
    </Ctx.Provider>
  )
}

export const useApp = () => useContext(Ctx)
