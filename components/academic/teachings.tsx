import type { LocaleProps } from "@/lib/profile"

import { describe, materials } from "@/lib/materials"

import { MaterialsList } from "./materials-list"
import { Intro } from "./ui"
export async function Teaching({ zh = false }: LocaleProps) {
  const items = await materials("teachings")
  return (
    <>
      <Intro field="teaching" title={zh ? "教学" : "Teaching"}>
        {zh
          ? "我在上海交通大学讲授数值分析与深度学习，课程从插值、数值积分延伸到用神经网络求解微分方程。"
          : "My courses at Shanghai Jiao Tong University span numerical analysis and deep learning, from interpolation and integration to neural methods for differential equations."}
      </Intro>
      <MaterialsList zh={zh} items={items.map((i) => ({ ...i, ...describe(i, zh) }))} />
    </>
  )
}
