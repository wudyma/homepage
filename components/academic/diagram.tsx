import { ViewTransition } from "react"

export default function Diagram({ kind }: { kind: string }) {
  return (
    <ViewTransition name={"project-" + kind} share="diagram" default="none">
      <svg aria-hidden="true" className="diagram" viewBox="0 0 300 120" stroke="currentColor">
        <use href={"/figures/" + kind + "#lines"} />
      </svg>
    </ViewTransition>
  )
}
