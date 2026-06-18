import { useApp } from '../context/AppContext'
import { IconBox, IconShield, IconUser } from './Icons'

export default function LoginPage() {
  const { login } = useApp()

  return (
    <div className="min-h-screen bg-[#0a0c12] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Ambient background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-violet-600/8 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-cyan-500/6 blur-[100px] pointer-events-none" />

      {/* Subtle grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-sm">
        {/* Brand */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-violet-800 mb-5 shadow-[0_0_40px_rgba(139,92,246,0.35)] border border-violet-500/30">
            <IconBox className="text-white" size={22} />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">InvTrack</h1>
          <p className="text-slate-500 text-sm mt-1">
            by <span className="text-slate-400">Sihyu IT Solutions</span>
          </p>
        </div>

        {/* Card */}
        <div className="bg-[#13151f] border border-white/8 rounded-2xl p-7 shadow-[0_24px_80px_rgba(0,0,0,0.5)]">
          <p className="text-slate-400 text-sm mb-6 leading-relaxed">
            Select a role to explore the demo. No credentials required.
          </p>

          <div className="flex flex-col gap-3">
            {/* Admin */}
            <button
              onClick={() => login('admin')}
              className="group relative w-full p-4 rounded-xl bg-violet-600/10 border border-violet-500/20 hover:bg-violet-600/20 hover:border-violet-500/50 transition-all duration-200 text-left"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-500/25 flex items-center justify-center text-violet-400 shrink-0 group-hover:bg-violet-600/30 transition-colors">
                  <IconShield size={18} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Administrator</p>
                  <p className="text-slate-500 text-xs mt-0.5">Full access · Inventory, suppliers, reports</p>
                </div>
                <div className="ml-auto text-slate-600 group-hover:text-violet-400 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6"/>
                  </svg>
                </div>
              </div>
            </button>

            {/* Staff */}
            <button
              onClick={() => login('user')}
              className="group relative w-full p-4 rounded-xl bg-cyan-600/10 border border-cyan-500/20 hover:bg-cyan-600/20 hover:border-cyan-500/50 transition-all duration-200 text-left"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-600/20 border border-cyan-500/25 flex items-center justify-center text-cyan-400 shrink-0 group-hover:bg-cyan-600/30 transition-colors">
                  <IconUser size={18} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Staff</p>
                  <p className="text-slate-500 text-xs mt-0.5">View inventory · Receive stock · Log waste</p>
                </div>
                <div className="ml-auto text-slate-600 group-hover:text-cyan-400 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
                    <path d="m9 18 6-6-6-6"/>
                  </svg>
                </div>
              </div>
            </button>
          </div>
        </div>

        <p className="text-center text-slate-700 text-xs mt-6">
          &copy; 2026 Sihyu IT Solutions
        </p>
      </div>
    </div>
  )
}
