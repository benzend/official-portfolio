import Link from 'next/link'

import { serviceCards } from '@/app/lib/services'

interface IServiceCardsProps {
  current?: string
}

export function ServiceCards({ current }: IServiceCardsProps) {
  return (
    <div className="bs-cards">
      {serviceCards.map((service) => {
        const here = current === service.slug
        return (
          <Link
            key={service.href}
            className={here ? 'bs-card is-current' : 'bs-card'}
            href={service.href}
            aria-current={here ? 'page' : undefined}
          >
            <span className="bs-card-num" aria-hidden="true">{service.num}</span>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            {here ? (
              <span className="bs-card-here" aria-hidden="true">YOU ARE HERE</span>
            ) : (
              <span className="bs-card-more" aria-hidden="true">
                Learn more <span>→</span>
              </span>
            )}
          </Link>
        )
      })}
    </div>
  )
}
