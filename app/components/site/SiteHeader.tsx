import Link from 'next/link'

import { BLogo } from '../svg/BLogo'

export type ISiteSection = 'services' | 'blog' | 'contact'

interface ISiteHeaderProps {
  current?: ISiteSection
  /** The link is this exact page (`/blog`). Otherwise `current` marks a section. */
  currentIsPage?: boolean
}

interface INavItem {
  key: ISiteSection
  href: string
  label: string
}

const NAV: INavItem[] = [
  { key: 'services', href: '/#build', label: 'Services' },
  { key: 'blog', href: '/blog', label: 'Blog' },
  { key: 'contact', href: '/#contact', label: 'Contact' },
]

function marker(key: ISiteSection, current?: ISiteSection, currentIsPage?: boolean): 'page' | 'location' | undefined {
  if (!current || current !== key) return undefined
  return currentIsPage ? 'page' : 'location'
}

/** Router-agnostic site header. The caller passes `current`; this file has no router hooks. */
export function SiteHeader({ current, currentIsPage }: ISiteHeaderProps) {
  return (
    <header className="bs-header">
      <div className="bs-header-in">
        <Link href="/" className="bs-brand" aria-label="Benjamin Scott, home">
          <BLogo fill="currentColor" width="13" height="28" />
          <span>Benjamin Scott</span>
        </Link>
        <nav className="bs-nav" aria-label="Main">
          {NAV.map((item) => (
            <Link key={item.key} href={item.href} aria-current={marker(item.key, current, currentIsPage)}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
