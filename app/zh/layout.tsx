import Shell from "@/components/academic/shell"
export { siteMetadata as metadata } from "@/lib/metadata"

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell zh>{children}</Shell>
}
