import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'
import './globals.css'

export const metadata: Metadata = {
  title: '고구마마켓',
  description: '고구마마켓',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <Link 
                href="/" 
                className="text-2xl font-bold text-orange-600 hover:text-orange-700 transition-colors"
              >
                고구마마켓
              </Link>

              {/* Navigation */}
              <nav className="flex items-center gap-3 sm:gap-4">
                <Link
                  href="/login"
                  className="px-3 sm:px-4 py-2 text-sm sm:text-base text-gray-700 hover:text-orange-600 transition-colors"
                >
                  로그인
                </Link>
                <Link
                  href="/signup"
                  className="px-3 sm:px-4 py-2 text-sm sm:text-base bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
                >
                  회원가입
                </Link>
              </nav>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 w-full">
          {children}
        </main>

        {/* Footer */}
        <footer className="w-full bg-gray-50 border-t border-gray-200 py-6">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-sm sm:text-base text-gray-600">
              ©2025 허세임ai, All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}

