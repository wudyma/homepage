import Home, { homeMetadata } from "@/components/academic/home"
export const metadata = homeMetadata(true)
export default function Page() {
  return <Home zh />
}
