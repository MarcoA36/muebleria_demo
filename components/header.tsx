'use client'

import Link from 'next/link'
import { ShoppingCart, Search, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="font-light text-xl text-slate-900">
            Avetton Studio
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-slate-600 hover:text-slate-900 transition text-sm">
              Inicio
            </Link>
            <Link href="/#products" className="text-slate-600 hover:text-slate-900 transition text-sm">
              Productos
            </Link>
            <Link href="/" className="text-slate-600 hover:text-slate-900 transition text-sm">
              Sobre nosotros
            </Link>
            <Link href="/" className="text-slate-600 hover:text-slate-900 transition text-sm">
              Contacto
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <Search className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute top-1 right-1 bg-slate-900 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                0
              </span>
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-2">
            <Link
              href="/"
              className="text-slate-600 hover:text-slate-900 transition text-sm py-2"
            >
              Inicio
            </Link>
            <Link
              href="/#products"
              className="text-slate-600 hover:text-slate-900 transition text-sm py-2"
            >
              Productos
            </Link>
            <Link
              href="/"
              className="text-slate-600 hover:text-slate-900 transition text-sm py-2"
            >
              Sobre nosotros
            </Link>
            <Link
              href="/"
              className="text-slate-600 hover:text-slate-900 transition text-sm py-2"
            >
              Contacto
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
