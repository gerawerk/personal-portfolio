import type React from "react"
import type { Metadata } from "next"
import { DM_Sans } from "next/font/google"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Gerawerk Zewudu - Portfolio",
  description:
    "Final-year Computer Science graduate passionate about building real-world applications using the MERN stack, Next.js, and AI-powered tools.",
  generator: "v0.app",
  icons: {
    icon: "/images/profile.jpg", // path from the public folder
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body className="antialiased">{children}</body>
    </html>
  )
}
