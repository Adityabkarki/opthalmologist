import type { ReactNode } from 'react'

interface PanelSectionProps {
  title: string
  subtitle?: string
  children: ReactNode
  className?: string
  bodyClassName?: string
  noPadding?: boolean
}

export function PanelSection({
  title,
  subtitle,
  children,
  className = '',
  bodyClassName = '',
  noPadding = false,
}: PanelSectionProps) {
  return (
    <section className={`panel h-full min-h-0 overflow-hidden ${className}`}>
      <header className="panel-header">
        <h2 className="text-sm font-semibold text-slate-200 xl:text-base 2xl:text-lg">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs text-slate-500 mt-0.5 xl:text-sm 2xl:text-base leading-snug">
            {subtitle}
          </p>
        )}
      </header>
      <div
        className={
          noPadding
            ? `flex-1 min-h-0 flex flex-col overflow-hidden ${bodyClassName}`
            : `panel-body ${bodyClassName}`
        }
      >
        {children}
      </div>
    </section>
  )
}
