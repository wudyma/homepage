import { PathUtils } from "fumadocs-core/source"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

import { Intro } from "@/components/academic/ui"
import { blog } from "@/lib/source"

function getName(path: string) {
  return PathUtils.basename(path, PathUtils.extname(path))
}

export const metadata = {
  title: "Writing",
  description: "Technical guides and annual reviews by Zheng Ma.",
}
export default function Page() {
  const posts = [...blog.getPages()].sort(
    (a, b) =>
      new Date(b.data.date ?? getName(b.path)).getTime() -
      new Date(a.data.date ?? getName(a.path)).getTime(),
  )

  return (
    <>
      <Intro field="writing" title="Writing">
        Technical guides and annual reviews.
      </Intro>
      <section className="block-section">
        {posts.map((post) => (
          <Link key={post.url} href={post.url} className="archive-line">
            <time>{new Date(post.data.date ?? getName(post.path)).toISOString().slice(0, 10)}</time>
            <span>
              {post.data.title}
              <small>{post.data.description}</small>
            </span>
            <ArrowUpRight />
          </Link>
        ))}
      </section>
    </>
  )
}
