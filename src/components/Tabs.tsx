'use client'

import { useRef } from 'react'

export type TabOrientation = 'horizontal' | 'vertical' | 'both'

export function useRovingTabs({
  count,
  onSelect,
  orientation = 'horizontal',
}: {
  count: number
  onSelect: (index: number) => void
  orientation?: TabOrientation
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  function getTabRef(index: number) {
    return (el: HTMLButtonElement | null) => {
      refs.current[index] = el
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (count === 0) return

    const allowHorizontal = orientation === 'horizontal' || orientation === 'both'
    const allowVertical = orientation === 'vertical' || orientation === 'both'

    let nextIndex: number | null = null
    if ((allowHorizontal && e.key === 'ArrowRight') || (allowVertical && e.key === 'ArrowDown')) {
      nextIndex = (index + 1) % count
    } else if ((allowHorizontal && e.key === 'ArrowLeft') || (allowVertical && e.key === 'ArrowUp')) {
      nextIndex = (index - 1 + count) % count
    } else if (e.key === 'Home') {
      nextIndex = 0
    } else if (e.key === 'End') {
      nextIndex = count - 1
    }

    if (nextIndex === null) return
    e.preventDefault()
    onSelect(nextIndex)
    refs.current[nextIndex]?.focus()
  }

  return { getTabRef, handleKeyDown }
}
