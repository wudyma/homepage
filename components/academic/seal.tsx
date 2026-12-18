function paths(mode: number, count: number) {
  const { sin, cos, PI } = Math
  return Array.from({ length: count }, (_, line) => {
    const s = (line / (count - 1)) * 2 - 1
    return Array.from({ length: 49 }, (_, j) => {
      const t = (2 * PI * j) / 48
      const r =
        mode === 0
          ? 14 + 3.9 * cos(t * 5 + s * 0.82)
          : 14.1 + 2.4 * cos(2 * t + s * 2.6) + 2.5 * sin(t * 3 + s * 0.8)
      const x = mode === 2 ? (15 + 2 * cos(2 * t + 2 * s)) * cos(t) : r * cos(t)
      const y =
        mode === 0
          ? r * sin(t)
          : mode === 1
            ? r * sin(t) * 0.82 + 3.2 * sin(2 * t + s * 2)
            : 9 * sin(2 * t) + 3 * sin(t * 2 + 2.6 * s)
      return (j ? "L" : "M") + (x + 20).toFixed(1) + " " + (y + 20).toFixed(1)
    }).join("")
  }).join("")
}
const marks = [paths(0, 5), paths(1, 5), paths(2, 5), paths(1, 12)]

export default function Seal({ mode = 3 }: { mode?: number }) {
  return (
    <svg
      className="seal"
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={mode === 3 ? 0.93 : 1.46}
      aria-hidden="true"
    >
      <path transform={`rotate(${[-16, 28, -27, 28][mode]} 20 20)`} d={marks[mode]} />
    </svg>
  )
}
