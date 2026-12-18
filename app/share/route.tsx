import { ImageResponse } from "next/og"
import { join } from "node:path"
import sharp from "sharp"

import Wordmark from "@/components/academic/wordmark"

export const dynamic = "force-static"
export async function GET() {
  const preview = await sharp(join(process.cwd(), "public", "orbit", "deeprte-dark.webp"))
    .resize(630)
    .png()
    .toBuffer()
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#ffffff",
        color: "#111216",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: "47%", paddingLeft: 60 }}>
        <Wordmark width={435} fill="#111216" />
        <div style={{ display: "flex", fontSize: 30, marginTop: 48 }}>
          Computational Mathematics
        </div>
        <div style={{ display: "flex", fontSize: 30 }}>Scientific Machine Learning</div>
        <div style={{ display: "flex", fontSize: 30 }}>Quantum Computing</div>
        <div style={{ display: "flex", fontSize: 23, marginTop: 68, color: "#545863" }}>
          Shanghai Jiao Tong University
        </div>
      </div>
      <div
        style={{
          display: "flex",
          width: 636,
          height: 630,
          alignItems: "center",
          justifyContent: "center",
          background: "#070811",
        }}
      >
        {/* oxlint-disable-next-line nextjs/no-img-element -- ImageResponse renders an embedded PNG. */}
        <img
          src={"data:image/png;base64," + preview.toString("base64")}
          width={630}
          height={630}
          alt=""
        />
      </div>
    </div>,
    { width: 1200, height: 630 },
  )
}
