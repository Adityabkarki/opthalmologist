export type AppPanel = 'simulator' | 'layers' | 'chat' | 'treatment'

interface MobileTabNavProps {
  active: AppPanel
  onChange: (panel: AppPanel) => void
  showNepali: boolean
}

const TABS: { id: AppPanel; en: string; ne: string; icon: string }[] = [
  { id: 'simulator', en: '3D Eye', ne: '३डी आँखा', icon: '👁' },
  { id: 'layers', en: 'Layers', ne: 'तह', icon: '📋' },
  { id: 'chat', en: 'Chat', ne: 'च्याट', icon: '💬' },
  { id: 'treatment', en: 'Plan', ne: 'उपचार', icon: '📄' },
]

export function MobileTabNav({ active, onChange, showNepali }: MobileTabNavProps) {
  return (
    <nav
      className="lg:hidden shrink-0 grid grid-cols-4 gap-1 p-2 border-t border-slate-800 bg-slate-950/95 safe-area-pb"
      aria-label="Main sections"
    >
      {TABS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onChange(tab.id)}
          className={`flex flex-col items-center justify-center gap-0.5 py-2 px-1 rounded-lg text-center transition-colors min-h-[56px] touch-manipulation ${
            active === tab.id
              ? 'bg-cyan-900/70 text-cyan-100 border border-cyan-600/50'
              : 'text-slate-500 hover:text-slate-200 hover:bg-slate-800/50 border border-transparent'
          }`}
        >
          <span className="text-lg leading-none" aria-hidden>
            {tab.icon}
          </span>
          <span className="text-[10px] font-medium leading-tight">
            {showNepali ? tab.ne : tab.en}
          </span>
        </button>
      ))}
    </nav>
  )
}
