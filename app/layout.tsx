import React from "react"
import type { Metadata } from 'next'
import { Inter, Cormorant_Garamond, DM_Sans, Plus_Jakarta_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { CartProvider } from "@/context/cart-context"
import { CartDrawer } from "@/components/cart-drawer"
import { FloatingShapes } from "@/components/floating-shapes"
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dm-sans",
});
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: 'TG Montessori',
  description: 'Premium Montessori toys and educational equipment for playschools — inspiring curiosity, creativity, and joy in every child.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${cormorant.variable} ${dmSans.variable} ${plusJakarta.variable} font-serif antialiased`}>
        <FloatingShapes />
        <CartProvider>
          <div className="relative" style={{ zIndex: 1 }}>
            {children}
          </div>
          <CartDrawer />
        </CartProvider>
        <Analytics />
      </body>
    </html>
  )
}
