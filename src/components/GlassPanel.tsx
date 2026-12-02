import { useState, type ReactNode, type SyntheticEvent } from 'react'

interface GlassPanelProps {
  children: ReactNode
  className?: string
  as?: 'section' | 'div' | 'article' | 'aside'
  id?: string
}

export function GlassPanel({
  children,
  className = '',
  as: Tag = 'section',
  id,
}: GlassPanelProps) {
  return (
    <Tag id={id} className={`glass-panel ${className}`.trim()}>
      {children}
    </Tag>
  )
}

interface SectionPanelProps {
  id?: string
  title: string
  children: ReactNode
  defaultOpen?: boolean
}

export function SectionPanel({
  id,
  title,
  children,
  defaultOpen = true,
}: SectionPanelProps) {
  const [open, setOpen] = useState(defaultOpen)

  function onToggle(event: SyntheticEvent<HTMLDetailsElement>) {
    setOpen(event.currentTarget.open)
  }

  return (
    <GlassPanel id={id} className="section-panel">
      <details className="section-fold" open={open} onToggle={onToggle}>
        <summary
          className="section-fold-summary"
          title="Click the heading or chevron to collapse or expand this section"
        >
          <h2>{title}</h2>
          <span className="fold-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path
                d="M6 9l6 6 6-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="fold-label">
            <span className="when-open">Collapse</span>
            <span className="when-closed">Expand</span>
          </span>
        </summary>
        <div className="section-fold-body">{children}</div>
      </details>
    </GlassPanel>
  )
}
