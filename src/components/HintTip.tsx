import { useCallback, useEffect, useId, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

interface HintTipProps {
  text: string
  children: ReactNode
  className?: string
  /** Reset sits above the trigger so it does not cover the next heading. */
  placement?: 'auto' | 'above' | 'below'
}

function anchorRect(wrapper: HTMLElement): DOMRect {
  const inner = wrapper.querySelector(
    'button, a, input, .rec-pill, .chip, .row-link, [data-tip-anchor]',
  )
  return (inner instanceof HTMLElement ? inner : wrapper).getBoundingClientRect()
}

export function HintTip({ text, children, className, placement = 'auto' }: HintTipProps) {
  const tooltipId = useId()
  const [box, setBox] = useState<DOMRect | null>(null)

  const show = useCallback((event: { currentTarget: EventTarget & HTMLElement }) => {
    setBox(anchorRect(event.currentTarget))
  }, [])

  const hide = useCallback(() => setBox(null), [])

  useEffect(() => {
    if (!box) return
    const close = () => setBox(null)
    window.addEventListener('scroll', close, true)
    window.addEventListener('resize', close)
    return () => {
      window.removeEventListener('scroll', close, true)
      window.removeEventListener('resize', close)
    }
  }, [box])

  let bubble = null
  if (box && typeof document !== 'undefined') {
    const width = Math.min(280, Math.max(196, Math.min(window.innerWidth - 24, 280)))
    const gap = placement === 'above' ? 18 : 12
    const spaceAbove = box.top
    const spaceBelow = window.innerHeight - box.bottom
    const preferAbove =
      placement === 'above' || (placement === 'auto' && spaceAbove >= 96 && spaceAbove >= spaceBelow)
    const placeBelow = placement === 'below' || (!preferAbove && spaceBelow > 72)
    const minCenter = width / 2 + 12
    const maxCenter = window.innerWidth - width / 2 - 12
    const left = Math.min(maxCenter, Math.max(minCenter, box.left + box.width / 2))
    const top = placeBelow ? box.bottom + gap : box.top - gap
    bubble = createPortal(
      <span
        id={tooltipId}
        className={`hint-bubble is-open${placeBelow ? ' is-below' : ' is-above'}${
          placement === 'above' ? ' is-padded' : ''
        }`}
        role="tooltip"
        style={{
          position: 'fixed',
          left,
          top,
          width,
          transform: placeBelow ? 'translate(-50%, 0)' : 'translate(-50%, -100%)',
        }}
      >
        {text}
      </span>,
      document.body,
    )
  }

  return (
    <span
      className={className ? `hint-tip ${className}` : 'hint-tip'}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
      aria-describedby={box ? tooltipId : undefined}
    >
      {children}
      {bubble}
    </span>
  )
}
