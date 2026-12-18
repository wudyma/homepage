// A family of projected orbits for each topic. These are illustrations, not experimental data.
export function curves(kind: string) {
  const { sin, cos, exp, PI } = Math
  return Array.from({ length: 30 }, (_, i) => {
    const u = i / 29,
      a = u * PI
    const points = Array.from({ length: 109 }, (_, j) => {
      const t = j / 108,
        b = 2 * PI * t,
        x = t * 2 - 1
      switch (kind) {
        case "deeprte":
          return [
            150 + 103 * cos(b) * cos(a) + 36 * sin(b) * sin(a),
            60 + 48 * sin(b) - 12 * cos(b) * sin(a),
          ]
        case "quantum":
          return [
            150 + 114 * cos(b + a) * cos(a) + 20 * sin(b),
            60 + 43 * sin(2 * b + a) + 7 * cos(a),
          ]
        case "apnn":
          return [
            40 + t * 190 + u * 33,
            83 - 68 * exp(-16 * (x - 0.3 * cos(a)) ** 2) * sin(a) - u * 16 + 12 * sin(4 * x + a),
          ]
        default:
          return [26 + 248 * t, 36 + u * 51 + 14 * sin(7 * x + a * 2) + 10 * cos(4 * x + a * 3)]
      }
    })
    return points.map(([x, y]) => x.toFixed(1) + "," + y.toFixed(1)).join(" ")
  })
}
