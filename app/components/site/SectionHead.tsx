import type { ReactNode } from 'react'

interface ISectionHeadProps {
  idx: string
  id: string
  children: ReactNode
}

export function SectionHead({ idx, id, children }: ISectionHeadProps) {
  return (
    <div className="bs-sec-head">
      <span className="bs-sec-idx" aria-hidden="true">{`${idx} //`}</span>
      <h2 id={id}>{children}</h2>
    </div>
  )
}
