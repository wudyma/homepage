import "@/app/globals.css"
import { RootProvider } from "fumadocs-ui/provider/next"
import localFont from "next/font/local"

const display = localFont({
  src: "./fonts/space-grotesk.woff2",
  variable: "--display",
  weight: "300 700",
})
const mono = localFont({
  src: "./fonts/jetbrains-mono.woff2",
  variable: "--mono",
  weight: "100 800",
})

export default function Document({
  children,
  zh = false,
}: {
  children: React.ReactNode
  zh?: boolean
}) {
  return (
    <html
      lang={zh ? "zh-CN" : "en"}
      className={`${display.variable} ${mono.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-screen flex-col">
        <RootProvider
          theme={{
            themes: ["light", "dark", "orbit-split"],
            defaultTheme: "system",
            enableSystem: true,
          }}
        >
          {children}
        </RootProvider>
      </body>
    </html>
  )
}
