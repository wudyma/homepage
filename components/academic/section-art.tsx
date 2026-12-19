// Each section uses a different family of cubic curves on the same drawing plane.
const fields = {
  research: [0.15, 82, 1.25],
  publications: [0.93, 74, 0.75],
  teaching: [1.56, 80, 1.45],
  people: [2.36, 67, 1.1],
  resources: [3.85, 84, 0.72],
  talks: [4.92, 75, 1.22],
  writing: [5.5, 74, 0.9],
}
export type Field = keyof typeof fields

function path([phase, height, twist]: number[], t: number) {
  const a = phase + twist * t
  const round = Math.round
  const center = round(195 + 35 * Math.sin(a))
  const mid = round(70 + 32 * Math.sin(phase + 2.4 * t))
  const slope = round(height * Math.cos(a))
  const left = round(70 + height * Math.sin(a - 1.5 * t))
  const right = round(70 - height * Math.cos(a + 1.9 * t))
  return `M0 ${70 + round(16 * t)}C82 ${left} ${center - 70} ${mid - slope} ${center} ${mid} S320 ${right} 390 ${70 - round(16 * t)}`
}

export default function SectionArt({ field }: { field: Field }) {
  const id = "field-" + field
  return (
    <svg className="section-art" viewBox="0 0 390 140" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id}>
          <stop offset="0" stopColor="currentColor" stopOpacity="0" />
          <stop offset=".19" stopColor="currentColor" stopOpacity=".45" />
          <stop offset=".52" stopColor="var(--accent)" stopOpacity=".84" />
          <stop offset=".87" stopColor="currentColor" stopOpacity=".4" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        stroke={`url(#${id})`}
        strokeWidth=".8"
        d={Array.from({ length: 28 }, (_, i) => path(fields[field], (2 * i) / 27 - 1)).join("")}
      />
    </svg>
  )
}
