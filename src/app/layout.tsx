import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title: "ClinicIQ - Systematic Accreditation Management",
  description: "Professional accreditation management solution for healthcare organizations. Streamline your systematic accreditation process with our comprehensive digital platform.",
  keywords: ["accreditation", "healthcare", "systematic", "management", "professional", "medical"],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans`}>
        {children}
        <Toaster />
      </body>
    </html>
  )
}