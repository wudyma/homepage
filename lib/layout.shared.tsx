import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared"

import Seal from "@/components/academic/seal"

import { github } from "./profile"

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="inline-flex items-center gap-2 text-sm tracking-tight">
          <span className="size-7">
            <Seal />
          </span>
          Zheng Ma / Notes
        </span>
      ),
      url: "/",
    },
    searchToggle: { enabled: true },
    links: [
      { text: "Resources", url: "/resources" },
      { text: "Research", url: "/research" },
    ],
    githubUrl: github,
  }
}
