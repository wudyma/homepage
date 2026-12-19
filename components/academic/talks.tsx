import type { LocaleProps } from "@/lib/profile"

import { materials } from "@/lib/materials"

import { MaterialsList } from "./materials-list"
import { Intro } from "./ui"
export async function Talks({ zh = false }: LocaleProps) {
  const items = await materials("talks")
  return (
    <>
      <Intro field="talks" title={zh ? "学术报告" : "Talks"}>
        {zh
          ? "研讨会与学术会议的演示文稿和源文件。"
          : "Slides and source files from seminars and conferences."}
      </Intro>
      <MaterialsList zh={zh} items={items} talks />
    </>
  )
}
