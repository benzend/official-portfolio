'use client'

import type { IServiceContent } from '@/app/lib/services'

import GlitchName from '../GlitchName'
import { ScrollAnimation } from '../ScrollAnimation'
import { ContactPills } from '../SocialLinks'
import { BLogo } from '../svg/BLogo'
import { SectionHead } from './SectionHead'
import { ServiceCards } from './ServiceCards'
import { SiteShell } from './SiteShell'

interface IServicePageProps {
  content: IServiceContent
}

export function ServicePage({ content }: IServicePageProps) {
  return (
    <SiteShell bg="live" current="services">
      <section className="bs-hero bs-hero--compact" aria-labelledby="name">
        <span className="bs-logo" aria-hidden="true">
          <BLogo fill="currentColor" width="40" height="87" />
        </span>
        <GlitchName text="Benjamin Scott" playOnLoad={false} oncePerSession />
        <p className="bs-tagline">{content.tagline}</p>
        <ul className="bs-tech bs-svc-tech" aria-label="Technologies">
          {content.icons.map(({ Icon, color }, index) => (
            <li key={`${content.slug}-${index}`} style={{ color }}>
              <Icon aria-hidden />
            </li>
          ))}
        </ul>
      </section>

      <ScrollAnimation direction="up" delay={0.1} fade={false}>
        <section className="bs-panel" aria-labelledby="stmt">
          <h2 className="bs-statement" id="stmt">{content.statement}</h2>
          <h3 className="bs-listlead">{content.listLead}</h3>
          <ul className="bs-checks">
            {content.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </ScrollAnimation>

      <ScrollAnimation direction="up" delay={0.2} fade={false}>
        <section className="bs-sec" aria-labelledby="eh">
          <SectionHead idx="01" id="eh">Explore All Services</SectionHead>
          <ServiceCards current={content.slug} />
        </section>
      </ScrollAnimation>

      <ScrollAnimation direction="up" delay={0.3} fade={false}>
        <section className="bs-sec" aria-labelledby="ch">
          <SectionHead idx="02" id="ch">Ways to Get in Touch</SectionHead>
          <p className="bs-lead">{content.contact}</p>
          <ContactPills />
          <p className="bs-closer">
            <em>{content.closer}</em>
            <span className="bs-caret" aria-hidden="true" />
          </p>
        </section>
      </ScrollAnimation>
    </SiteShell>
  )
}
