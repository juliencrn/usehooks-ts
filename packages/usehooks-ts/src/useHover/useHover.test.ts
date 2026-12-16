import { act, fireEvent, renderHook } from '@testing-library/react'

import { useHover } from './useHover'

describe('useHover()', () => {
  const el = {
    current: document.createElement('div'),
  }

  it('result must be initially false', () => {
    const { result } = renderHook(() => useHover(el))
    expect(result.current).toBe(false)
  })

  it('value must be true when firing hover action on element', () => {
    const { result } = renderHook(() => useHover(el))

    expect(result.current).toBe(false)

    act(() => void fireEvent.mouseEnter(el.current))
    expect(result.current).toBe(true)
  })

  it('value must turn back into false when firing mouseleave action on element', () => {
    const { result } = renderHook(() => useHover(el))

    expect(result.current).toBe(false)

    act(() => void fireEvent.mouseEnter(el.current))
    expect(result.current).toBe(true)

    act(() => void fireEvent.mouseLeave(el.current))
    expect(result.current).toBe(false)
  })

  it('ignores events outside the ref when there is no element', () => {
    const ref: { current: HTMLDivElement | null } = { current: null }
    const { result } = renderHook(() => useHover(ref))

    fireEvent.mouseEnter(window)
    expect(result.current).toBe(false)
  })

  it('resets hover when the element is removed and tracks it again when reattached', () => {
    const target = document.createElement('div')
    const ref: { current: HTMLDivElement | null } = { current: target }
    const { result, rerender } = renderHook(() => useHover(ref))

    fireEvent.mouseEnter(target)
    expect(result.current).toBe(true)

    ref.current = null
    rerender()
    expect(result.current).toBe(false)
    fireEvent.mouseEnter(target)
    expect(result.current).toBe(false)

    ref.current = target
    rerender()
    fireEvent.mouseEnter(target)
    expect(result.current).toBe(true)
  })

  it('tracks the replacement without responding to the old element', () => {
    const original = document.createElement('div')
    const replacement = document.createElement('div')
    const ref = { current: original }
    const { result, rerender } = renderHook(() => useHover(ref))

    fireEvent.mouseEnter(original)
    expect(result.current).toBe(true)
    rerender()
    expect(result.current).toBe(true)

    ref.current = replacement
    rerender()
    expect(result.current).toBe(false)
    fireEvent.mouseEnter(original)
    expect(result.current).toBe(false)
    fireEvent.mouseEnter(replacement)
    expect(result.current).toBe(true)
    fireEvent.mouseLeave(replacement)
    expect(result.current).toBe(false)
  })
})
