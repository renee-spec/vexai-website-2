import type { ReactNode, MouseEvent } from 'react'
import { Link, useLocation } from 'react-router'

/**
 * Link to a section on a page, e.g. "/#contact" or "/en#faq".
 * On that page itself it scrolls smoothly; elsewhere it navigates and Home scrolls on mount.
 */
export default function SectionLink({
  to,
  className,
  children,
  onClick,
  onMouseMove,
}: {
  to: string
  className?: string
  children: ReactNode
  onClick?: () => void
  onMouseMove?: (e: MouseEvent<HTMLAnchorElement>) => void
}) {
  const { pathname } = useLocation()
  const [page, id] = to.split('#')
  return (
    <Link
      to={to}
      className={className}
      onMouseMove={onMouseMove}
      onClick={(e) => {
        onClick?.()
        if (pathname === page && id) {
          const el = document.getElementById(id)
          if (el) {
            e.preventDefault()
            el.scrollIntoView({ behavior: 'smooth' })
            history.replaceState(null, '', `#${id}`)
          }
        }
      }}
    >
      {children}
    </Link>
  )
}
