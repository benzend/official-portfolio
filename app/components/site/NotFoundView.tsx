import Link from 'next/link'

import GlitchName from '../GlitchName'
import { BrokenTrace } from './BrokenTrace'
import { SiteShell } from './SiteShell'

export function NotFoundView() {
  return (
    <SiteShell bg="live">
      <section className="bs-404" aria-labelledby="name">
        <GlitchName text="404" />
        <BrokenTrace />
        <p className="bs-404-msg">This page could not be found.</p>
        <div className="bs-pills">
          <Link className="bs-pill" href="/">Home</Link>
          <Link className="bs-pill" href="/blog">Blog</Link>
        </div>
      </section>
    </SiteShell>
  )
}
