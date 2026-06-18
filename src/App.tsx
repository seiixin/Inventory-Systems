import { AppProvider, useApp } from './context/AppContext'
import LoginPage from './components/LoginPage'
import Layout from './components/Layout'

function Inner() {
  const { role } = useApp()
  return role ? <Layout /> : <LoginPage />
}

export default function App() {
  return (
    <AppProvider>
      <Inner />
    </AppProvider>
  )
}
