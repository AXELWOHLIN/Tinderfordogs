'use client'
import { useState, useRef, useCallback } from 'react'

export function useSwipe(onSwipeLeft, onSwipeRight) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const startPos = useRef({ x: 0, y: 0 })
  const currentPos = useRef({ x: 0, y: 0 })
  const ref = useRef(null)

  const handleStart = useCallback((clientX, clientY) => {
    setIsDragging(true)
    startPos.current = { x: clientX, y: clientY }
    currentPos.current = { x: clientX, y: clientY }
  }, [])

  const handleMove = useCallback((clientX, clientY) => {
    if (!isDragging) return
    currentPos.current = { x: clientX, y: clientY }
    const dx = clientX - startPos.current.x
    const dy = clientY - startPos.current.y
    setOffset({ x: dx, y: dy })
  }, [isDragging])

  const handleEnd = useCallback(() => {
    if (!isDragging) return
    setIsDragging(false)
    const dx = offset.x

    if (dx > 100) {
      onSwipeRight?.()
    } else if (dx < -100) {
      onSwipeLeft?.()
    }
    setOffset({ x: 0, y: 0 })
  }, [isDragging, offset.x, onSwipeLeft, onSwipeRight])

  const onTouchStart = useCallback((e) => {
    const touch = e.touches[0]
    handleStart(touch.clientX, touch.clientY)
  }, [handleStart])

  const onTouchMove = useCallback((e) => {
    const touch = e.touches[0]
    handleMove(touch.clientX, touch.clientY)
  }, [handleMove])

  const onMouseDown = useCallback((e) => {
    handleStart(e.clientX, e.clientY)
  }, [handleStart])

  const onMouseMove = useCallback((e) => {
    handleMove(e.clientX, e.clientY)
  }, [handleMove])

  const direction = offset.x > 30 ? 'right' : offset.x < -30 ? 'left' : null

  return {
    ref,
    offset,
    isDragging,
    direction,
    handlers: {
      onTouchStart,
      onTouchMove,
      onTouchEnd: handleEnd,
      onMouseDown,
      onMouseMove,
      onMouseUp: handleEnd,
      onMouseLeave: handleEnd,
    },
  }
}
