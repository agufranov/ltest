import type { PropsWithChildren, ReactNode } from 'react'

interface DetailSectionProps extends PropsWithChildren {
  title: string
  aside?: ReactNode
}

export function DetailSection({ title, aside, children }: DetailSectionProps) {
  return (
    <section className="detail-section">
      <div className="section-title-row"><h2>{title}</h2>{aside}</div>
      {children}
    </section>
  )
}
