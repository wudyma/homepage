import { ArrowUp, ArrowUpRight } from "lucide-react"
import Link from "next/link"

import Document from "@/app/document"
import { email, github, local, type LocaleProps } from "@/lib/profile"

import Navigation from "./navigation"

const year = new Date().getFullYear()

export default function Shell({
  zh = false,
  children,
}: LocaleProps & { children: React.ReactNode }) {
  return (
    <Document zh={zh}>
      <div className="academic" id="top">
        <a href="#content" className="skip">
          {zh ? "跳至正文" : "Skip to content"}
        </a>
        <Navigation zh={zh} />
        <main id="content" className="frame">
          {children}
        </main>
        <footer className="frame">
          <span>© {year} Zheng Ma</span>
          <Link href={local(zh, "/bio")}>{zh ? "简历" : "Biography & CV"}</Link>
          <a href={"mailto:" + email}>{email}</a>
          <a href={github}>
            GitHub <ArrowUpRight />
          </a>
          <a href="#top" aria-label={zh ? "返回顶部" : "Back to top"}>
            <ArrowUp />
          </a>
        </footer>
      </div>
    </Document>
  )
}
