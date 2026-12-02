import { useCallback, useEffect, useRef } from 'react'

function canScrollX(el: HTMLElement): boolean {
  return el.scrollWidth > el.clientWidth + 1
}

/**
 * Callback ref: a vertical mouse wheel scrolls this element sideways when
 * its contents overflow. Touch swipes are unchanged. Nested `data-hscroll`
 * strips keep the wheel for themselves.
 */
export function useHorizontalWheel<T extends HTMLElement>() {
  const cleanup = useRef<(() => void) | null>(null)

  useEffect(() => {
    return () => {
      cleanup.current?.()
      cleanup.current = null
    }
  }, [])

  return useCallback((node: T | null) => {
    cleanup.current?.()
    cleanup.current = null
    if (!node) return

    node.setAttribute('data-hscroll', '')

    const onWheel = (event: WheelEvent) => {
      if (!canScrollX(node)) return
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
      if (event.deltaY === 0) return

      const target = event.target
      if (target instanceof Node && target !== node) {
        const from = target instanceof Element ? target : target.parentElement
        const nested = from?.closest('[data-hscroll]')
        if (
          nested instanceof HTMLElement &&
          nested !== node &&
          node.contains(nested) &&
          canScrollX(nested)
        ) {
          return
        }
      }

      let delta = event.deltaY
      if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) delta *= 16
      else if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) {
        delta *= node.clientWidth
      }

      const max = node.scrollWidth - node.clientWidth
      const next = Math.min(max, Math.max(0, node.scrollLeft + delta))
      if (next === node.scrollLeft) return
      node.scrollLeft = next
      event.preventDefault()
      event.stopPropagation()
    }

    node.addEventListener('wheel', onWheel, { passive: false })
    cleanup.current = () => node.removeEventListener('wheel', onWheel)
  }, [])
}
