"use client"

import { ArrowRight, ArrowUpRight, Maximize, Minimize, Pause, Play } from "lucide-react"
import { useTheme } from "next-themes"
import Link from "next/link"
import { useEffect, useEffectEvent, useRef, useState, type ReactNode } from "react"

import { areas } from "@/lib/areas"
import { animateOrbit } from "@/lib/orbit"
import { local, sections, type LocaleProps } from "@/lib/profile"

import Seal from "./seal"

function Sculpture({
  scene,
  select,
  zh = false,
}: LocaleProps & { scene: number; select: (index: number) => void }) {
  const figure = useRef<HTMLElement>(null)
  const [fullscreen, setFullscreen] = useState<"unavailable" | "window" | "full">("unavailable")
  const expanded = fullscreen === "full"

  useEffect(() => {
    if (!document.fullscreenEnabled) return
    function sync() {
      setFullscreen(document.fullscreenElement === figure.current ? "full" : "window")
    }
    sync()
    document.addEventListener("fullscreenchange", sync)
    return () => document.removeEventListener("fullscreenchange", sync)
  }, [])

  async function toggleFullscreen() {
    try {
      if (expanded) await document.exitFullscreen()
      else await figure.current?.requestFullscreen()
    } catch {
      // Some embedded browsers expose the API but disallow fullscreen.
      if (!document.fullscreenElement) setFullscreen("unavailable")
    }
  }
  const { resolvedTheme } = useTheme()
  const light = resolvedTheme !== "dark" && resolvedTheme !== "orbit-split"
  const canvas = useRef<HTMLCanvasElement>(null)
  const controller = useRef<ReturnType<typeof animateOrbit> | null>(null)
  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(false)
  const current = useEffectEvent(() => ({ scene, light, playing }))
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setPlaying(!media.matches)
    const art = animateOrbit(canvas.current!, current(), setReady)
    controller.current = art
    sync()
    media.addEventListener("change", sync)
    return () => {
      media.removeEventListener("change", sync)
      art.dispose()
      controller.current = null
    }
  }, [])
  useEffect(() => {
    controller.current?.update({ scene, light, playing })
  }, [scene, light, playing])
  const area = areas[scene]
  const lang = zh ? 1 : 0
  const label = playing ? (zh ? "暂停动画" : "Pause animation") : zh ? "播放动画" : "Play animation"
  const fullscreenLabel = expanded
    ? zh
      ? "退出全屏"
      : "Exit fullscreen"
    : zh
      ? "全屏查看"
      : "View fullscreen"
  return (
    <figure
      className="piece"
      ref={figure}
      onKeyDown={(event) => {
        if (event.altKey || event.metaKey || event.ctrlKey) return
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault()
          const next = (scene + (event.key === "ArrowLeft" ? -1 : 1) + areas.length) % areas.length
          select(next)
          figure.current
            ?.querySelectorAll<HTMLButtonElement>(".scene-index button")
            [next]?.focus({ preventScroll: true })
        }
      }}
    >
      <div className="stage" data-ready={ready} data-field={area.slug} aria-hidden="true">
        <canvas ref={canvas} />
      </div>
      <div className="art-tools">
        <div
          className="scene-index"
          role="group"
          aria-label={zh ? "切换研究图形" : "Choose a research figure"}
        >
          {areas.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => select(index)}
              aria-controls="feature"
              aria-pressed={scene === index}
              aria-label={item.topic[lang]}
              title={item.topic[lang]}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
        {fullscreen !== "unavailable" && (
          <button
            className="expand-art"
            type="button"
            title={fullscreenLabel}
            aria-label={fullscreenLabel}
            onClick={toggleFullscreen}
          >
            {expanded ? <Minimize /> : <Maximize />}
          </button>
        )}
      </div>
      <figcaption>
        <div id="feature" aria-live="polite" aria-atomic="true">
          <Link
            key={area.slug}
            href={local(zh, "/research/" + area.slug)}
            onNavigate={() => {
              if (expanded) void toggleFullscreen()
            }}
          >
            <span>
              {area.title[lang]} <ArrowUpRight />
            </span>
            <small>{area.subtitle[lang]}</small>
          </Link>
        </div>
        {ready && (
          <button
            type="button"
            className="play"
            aria-label={label}
            title={label}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
          </button>
        )}
      </figcaption>
    </figure>
  )
}

type OverviewProps = LocaleProps & {
  profile: ReactNode
  intro: ReactNode
  index: { slug: string; body: ReactNode }[]
}
export default function Overview({ zh = false, profile, intro, index }: OverviewProps) {
  const [scene, select] = useState(1)
  const active = areas[scene]
  return (
    <div className="orbit-home" data-active={active.slug}>
      <section className="orbit-hero">
        {profile}
        <div className="modes" role="group" aria-label={zh ? "研究方向" : "Research areas"}>
          {areas.map((area, i) => (
            <Link
              key={area.slug}
              href={local(zh, "/research/" + area.slug)}
              className="area"
              aria-current={i === scene}
              aria-controls="feature"
              onNavigate={(event) => {
                if (i === scene) return
                event.preventDefault()
                select(i)
              }}
            >
              <Seal mode={i} />
              <span>{area.topic[zh ? 1 : 0]}</span>
              <ArrowRight />
            </Link>
          ))}
        </div>
        <Sculpture scene={scene} select={select} zh={zh} />
        <nav id="home-nav" className="primary" aria-label={zh ? "主要栏目" : "Primary"}>
          {sections.slice(0, 4).map(([slug, en, cn]) => (
            <Link key={slug} href={local(zh, "/" + slug)}>
              {zh ? cn : en}
            </Link>
          ))}
        </nav>
      </section>
      <div className="frame">
        {intro}
        <div className="project-register" key={active.slug}>
          {index.map((item) => (
            <details key={item.slug} open={item.slug === active.slug}>
              {item.body}
            </details>
          ))}
        </div>
      </div>
    </div>
  )
}
