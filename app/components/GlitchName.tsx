'use client'

import { useCallback, useEffect, useRef } from 'react'

interface IGlitchNameProps {
  text: string
  className?: string
  /** Play the one-shot glitch after mount. Hover and focus always play. */
  playOnLoad?: boolean
  /** Play on load only the first time this browser session sees a service page. */
  oncePerSession?: boolean
}

const GLITCH_KEY = 'bs-glitch'

const COOLDOWN_MS = 1500
const GLITCH_MS = 950

/** Name heading. One-shot RGB split on load, hover, and keyboard focus. */
export default function GlitchName({
  text,
  className = '',
  playOnLoad = true,
  oncePerSession = false,
}: IGlitchNameProps) {
  const spanRef = useRef<HTMLSpanElement>(null)
  const lastRun = useRef(-Infinity)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const play = useCallback(() => {
    const el = spanRef.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const now = performance.now()
    if (now - lastRun.current < COOLDOWN_MS) return
    lastRun.current = now
    el.classList.remove('is-glitching')
    void el.offsetWidth
    el.classList.add('is-glitching')
    clearTimeout(timer.current)
    timer.current = setTimeout(() => el.classList.remove('is-glitching'), GLITCH_MS)
  }, [])

  useEffect(() => {
    let claimedSession = false
    if (oncePerSession) {
      try {
        if (sessionStorage.getItem(GLITCH_KEY)) return
        sessionStorage.setItem(GLITCH_KEY, '1')
        claimedSession = true
      } catch {
        claimedSession = true
      }
    } else if (!playOnLoad) {
      return
    }

    const el = spanRef.current
    const id = requestAnimationFrame(play)
    const started = performance.now()
    return () => {
      cancelAnimationFrame(id)
      clearTimeout(timer.current)
      lastRun.current = -Infinity
      el?.classList.remove('is-glitching')
      // Strict Mode replays effects immediately. Release the claim so the replay can play.
      // A real navigation happens later and keeps the claim for the rest of the session.
      if (claimedSession && performance.now() - started < 200) {
        try {
          sessionStorage.removeItem(GLITCH_KEY)
        } catch {
          /* sessionStorage unavailable */
        }
      }
    }
  }, [play, playOnLoad, oncePerSession])

  return (
    <h1
      id="name"
      className={className ? `bs-name ${className}` : 'bs-name'}
      aria-label={text}
      onPointerEnter={play}
      onFocus={play}
    >
      <span ref={spanRef} className="bs-glitch" data-text={text} aria-hidden="true">
        {text}
      </span>
    </h1>
  )
}
