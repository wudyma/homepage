import { ArrowRight, ArrowUpRight } from "lucide-react"
import Link from "next/link"

import SectionArt, { type Field } from "./section-art"

export function Heading({
  children,
  href,
  more,
}: {
  children: React.ReactNode
  href?: string
  more?: string
}) {
  return (
    <div className="section-heading">
      <h2>{children}</h2>
      {href && (
        <Link className="more" href={href}>
          {more} <ArrowRight />
        </Link>
      )}
    </div>
  )
}
export function Intro({
  title,
  children,
  field,
}: {
  title: string
  children?: React.ReactNode
  field?: Field
}) {
  return (
    <div className={field ? "intro illustrated" : "intro"}>
      <div>
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
      {field && <SectionArt field={field} />}
    </div>
  )
}
export function Links({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <div className="inline-links">
      {items.map(([text, href]) => (
        <Link key={href} href={href}>
          {text}
          <ArrowUpRight />
        </Link>
      ))}
    </div>
  )
}
