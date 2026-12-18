"use client"

import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react"
import { useTheme } from "next-themes"
import Link from "next/link"
import { useEffect, useEffectEvent, useRef, useState, type ReactNode } from "react"

import { areas } from "@/lib/areas"
import { animateOrbit } from "@/lib/orbit"
import { local, sections, type LocaleProps } from "@/lib/profile"

import Seal from "./seal"

function Sculpture({ scene, zh = false }: LocaleProps & { scene: number }) {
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
  return (
    <figure className="piece">
      <div className="stage" data-ready={ready} data-field={area.slug} aria-hidden="true">
        <canvas ref={canvas} />
      </div>
      <figcaption>
        <div id="feature" aria-live="polite" aria-atomic="true">
          <Link key={area.slug} href={local(zh, "/research/" + area.slug)}>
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
        <Sculpture scene={scene} zh={zh} />
        <nav className="primary" aria-label={zh ? "主要栏目" : "Primary"}>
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
