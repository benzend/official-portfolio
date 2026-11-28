'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'

import { initCircuitBackground, type ICircuitBackgroundOptions } from '@/app/lib/circuit-bg'

export type ICircuitVariant = 'live' | 'calm' | 'still'

const VARIANT_OPTIONS: Record<ICircuitVariant, ICircuitBackgroundOptions> = {
  live: {},
  calm: {
    line: 'rgba(46,242,200,.09)',
    pad: 'rgba(46,242,200,.2)',
    pulseAlpha: 0.22,
    pulses: 0.5,
    speed: 0.6,
  },
  still: {
    line: 'rgba(46,242,200,.09)',
    pad: 'rgba(46,242,200,.2)',
    still: true,
  },
}

interface ICircuitBackgroundProps {
  variant?: ICircuitVariant
}

/** Fixed, decorative circuit-trace canvas, scanlines, and cursor glow. */
export default function CircuitBackground({ variant = 'live' }: ICircuitBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const previous = document.body.dataset.bg
    document.body.dataset.bg = variant
    return () => {
      if (document.body.dataset.bg === variant) {
        if (previous) document.body.dataset.bg = previous
        else delete document.body.dataset.bg
      }
    }
  }, [variant])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    return initCircuitBackground(canvas, VARIANT_OPTIONS[variant])
  }, [variant])

  useEffect(() => {
    const glow = glowRef.current
    if (!glow || variant !== 'live') return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = window.matchMedia('(pointer: fine)')
    let frame = 0

    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        glow.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`
        glow.classList.add('is-on')
      })
    }

    const leave = () => {
      glow.classList.remove('is-on')
    }

    const sync = () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      if (reduceMotion.matches || !finePointer.matches) {
        glow.classList.remove('is-on')
        return
      }
      window.addEventListener('pointermove', move, { passive: true })
      document.addEventListener('pointerleave', leave)
    }

    sync()
    reduceMotion.addEventListener('change', sync)
    finePointer.addEventListener('change', sync)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      reduceMotion.removeEventListener('change', sync)
      finePointer.removeEventListener('change', sync)
    }
  }, [variant])

  return (
    <>
      <div className="bs-circuit" aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>
      <div className="bs-scanlines" aria-hidden="true" />
      <div className="bs-cursor-glow" id="glow" ref={glowRef} aria-hidden="true" />
    </>
  )
}
