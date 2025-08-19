import type React from "react"
import type { Metadata } from "next"
import { Bangers, Anton } from "next/font/google"
import "./globals.css"

const bangers = Bangers({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bangers",
})

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-anton",
})

export const metadata: Metadata = {
  title: "La Casa de Papel - The Heist",
  description: "Bella Ciao! Welcome to the ultimate Money Heist experience",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${bangers.variable} ${anton.variable}`}>
      <body className="bg-black text-white overflow-x-hidden">{children}</body>
    </html>
  )
}
