import type { Paper } from "@/lib/papers"

export default function Authors({ paper }: { paper: Paper }) {
  return (
    <span lang="en">
      {paper.author.map(({ given, family }, i) => {
        const name = given + " " + family
        return (
          <span key={i}>
            {i > 0 ? ", " : ""}
            {name === "Zheng Ma" ? <strong>{name}</strong> : name}
          </span>
        )
      })}
    </span>
  )
}
