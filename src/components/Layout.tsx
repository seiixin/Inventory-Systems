import { useApp } from '../context/AppContext'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import Dashboard from '../pages/Dashboard'
import Inventory from '../pages/Inventory'
import Suppliers from '../pages/Suppliers'
import PurchaseOrders from '../pages/PurchaseOrders'
import WasteTracking from '../pages/WasteTracking'
import Reports from '../pages/Reports'
import ReceiveStock from '../pages/ReceiveStock'
import Settings from '../pages/Settings'

export default function Layout() {
  const { activePage, sidebarOpen } = useApp()

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <Dashboard />
      case 'inventory': return <Inventory />
      case 'suppliers': return <Suppliers />
      case 'orders':    return <PurchaseOrders />
      case 'waste':     return <WasteTracking />
      case 'reports':   return <Reports />
      case 'receive':   return <ReceiveStock />
      case 'settings':  return <Settings />
      default:          return <Dashboard />
    }
  }

  return (
    <div className="flex h-screen bg-[#0f1117] overflow-hidden">
      <Sidebar />

      {/* Main content shifts right to account for sidebar */}
      <div
        className={`flex flex-col flex-1 min-w-0 transition-all duration-300 ${
          sidebarOpen ? 'lg:ml-60' : 'lg:ml-16'
        }`}
      >
        <Topbar />
        <main className="flex-1 overflow-y-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  )
}
