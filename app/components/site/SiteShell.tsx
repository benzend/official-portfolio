import type { ReactNode } from 'react'

import CircuitBackground, { type ICircuitVariant } from '../CircuitBackground'
import { SocialStrip } from '../SocialLinks'
import { SiteHeader, type ISiteSection } from './SiteHeader'

interface ISiteShellProps {
  bg?: ICircuitVariant
  current?: ISiteSection
  currentIsPage?: boolean
  children: ReactNode
}

/** Shared frame for every route except the homepage. */
export function SiteShell({ bg = 'live', current, currentIsPage, children }: ISiteShellProps) {
  return (
    <>
      <CircuitBackground variant={bg} />
      <SiteHeader current={current} currentIsPage={currentIsPage} />
      <main className="bs-content bs-wrap">{children}</main>
      <SocialStrip layout="row" />
    </>
  )
}
