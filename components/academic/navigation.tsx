"use client"
import { ArrowUpRight, Contrast, Menu, Monitor, Moon, Sun, X } from "lucide-react"
import { useTheme } from "next-themes"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { email, local, sections, type LocaleProps } from "@/lib/profile"

import Seal from "./seal"

const themes = [
  ["system", "System", "跟随系统", Monitor],
  ["light", "Light", "亮色", Sun],
  ["dark", "Dark", "暗色", Moon],
  ["orbit-split", "Split homepage", "首页明暗分屏", Contrast],
] as const

function ThemeMenu({ zh }: LocaleProps) {
  const { theme, setTheme } = useTheme()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={zh ? "切换主题" : "Color theme"}>
        <Contrast className="hidden [.orbit-split_&]:block" />
        <Sun className="dark:hidden [.orbit-split_&]:hidden" />
        <Moon className="hidden dark:block" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8}>
        <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
          {themes.map(([value, en, cn, Icon]) => (
            <DropdownMenuRadioItem key={value} value={value} className="min-h-10 gap-3 pr-5">
              <Icon />
              {zh ? cn : en}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
export default function Navigation({ zh = false }: LocaleProps) {
  const pathname = usePathname()
  const path = (zh ? pathname.slice(3) : pathname) || "/"
  const home = path === "/"
  const shared = path.startsWith("/blog")
  const active = ["/talks", "/bio", "/blog"].some((prefix) => path.startsWith(prefix))
    ? "resources"
    : path.split("/")[1]
  const mast = useRef<HTMLElement>(null)
  const [pinned, setPinned] = useState(false)
  useEffect(() => {
    const header = mast.current!
    const shortcuts = home ? document.getElementById("home-nav") : null
    let headerVisible = true
    let shortcutsVisible = false
    // On short screens the shortcuts can start below the fold. Keep a way
    // to navigate whenever both the header and the shortcut row are out of reach.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === header) headerVisible = entry.intersectionRatio >= 0.5
          else shortcutsVisible = entry.intersectionRatio >= 0.8
        }
        setPinned(!headerVisible && !shortcutsVisible)
      },
      { threshold: [0.5, 0.8] },
    )
    observer.observe(header)
    if (shortcuts) observer.observe(shortcuts)
    return () => observer.disconnect()
  }, [home])
  const menu = useRef<HTMLDialogElement>(null)
  const close = () => menu.current?.close()
  const links = sections.map(([slug, en, cn]) => (
    <Link
      key={slug}
      href={local(zh, "/" + slug)}
      onClick={close}
      aria-current={active === slug ? "page" : undefined}
    >
      {zh ? cn : en}
    </Link>
  ))
  return (
    <header ref={mast} className={home ? "mast home-mast" : "mast"} data-pinned={pinned}>
      <div className="frame mast-inner">
        <Link
          href={home ? "#top" : local(zh)}
          className="signature"
          aria-label={zh ? "马征主页" : "Zheng Ma home"}
        >
          <Seal />
          <span lang="zh-CN">马征</span>
        </Link>
        {(!home || pinned) && <nav aria-label={zh ? "主导航" : "Main navigation"}>{links}</nav>}
        <div className="tools">
          <Link
            lang={zh ? "en" : "zh-CN"}
            href={local(!zh, shared ? "/resources" : home ? "" : path)}
          >
            {zh ? "EN" : "中文"}
          </Link>
          <ThemeMenu zh={zh} />
          <button
            className="menu-trigger"
            type="button"
            aria-label={zh ? "菜单" : "Menu"}
            aria-haspopup="dialog"
            aria-controls="site-menu"
            onClick={() => menu.current?.showModal()}
          >
            <Menu />
          </button>
        </div>
      </div>
      <dialog
        ref={menu}
        className="site-menu"
        id="site-menu"
        aria-labelledby="menu-label"
        onClick={(event) => {
          if (event.target === event.currentTarget) close()
        }}
      >
        <div>
          <div className="menu-heading">
            <h2 className="label" id="menu-label">
              {zh ? "导航" : "Menu"}
            </h2>
            <button aria-label={zh ? "关闭" : "Close"} onClick={close}>
              <X />
            </button>
          </div>
          <nav aria-label={zh ? "网站导航" : "Site navigation"}>{links}</nav>
          <nav className="extras" aria-label={zh ? "更多链接" : "More links"}>
            <Link href={local(zh, "/bio")} onClick={close}>
              {zh ? "简介与简历" : "Biography & CV"}
            </Link>
            <Link href={local(zh, "/talks")} onClick={close}>
              {zh ? "学术报告" : "Talks"}
            </Link>
            <Link href="/blog" onClick={close}>
              {zh ? "写作" : "Writing"}
            </Link>
            <Link href="/docs" onClick={close}>
              {zh ? "研究笔记" : "Research notes"}
            </Link>
          </nav>
          <a href={"mailto:" + email}>
            {email} <ArrowUpRight />
          </a>
        </div>
      </dialog>
    </header>
  )
}
