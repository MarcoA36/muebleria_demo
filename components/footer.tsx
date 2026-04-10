'use client'

import Link from 'next/link'
import { Separator } from '@/components/ui/separator'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-100 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-light mb-4">Avetton Studio</h3>
            <p className="text-sm text-slate-400">
              Muebles y accesorios de diseño contemporáneo con materiales naturales de la más alta calidad.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-light text-base mb-4">Navegación</h4>
            <nav className="space-y-3">
              <Link href="/" className="text-sm text-slate-400 hover:text-slate-100 transition">
                Inicio
              </Link>
              <br />
              <Link href="/" className="text-sm text-slate-400 hover:text-slate-100 transition">
                Productos
              </Link>
              <br />
              <Link href="/" className="text-sm text-slate-400 hover:text-slate-100 transition">
                Sobre nosotros
              </Link>
              <br />
              <Link href="/" className="text-sm text-slate-400 hover:text-slate-100 transition">
                Contacto
              </Link>
            </nav>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="font-light text-base mb-4">Soporte</h4>
            <nav className="space-y-3">
              <Link href="/" className="text-sm text-slate-400 hover:text-slate-100 transition">
                Envíos
              </Link>
              <br />
              <Link href="/" className="text-sm text-slate-400 hover:text-slate-100 transition">
                Devoluciones
              </Link>
              <br />
              <Link href="/" className="text-sm text-slate-400 hover:text-slate-100 transition">
                FAQs
              </Link>
              <br />
              <Link href="/" className="text-sm text-slate-400 hover:text-slate-100 transition">
                Política de privacidad
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-light text-base mb-4">Contacto</h4>
            <div className="space-y-3 text-sm text-slate-400">
              <p>
                Email:{' '}
                <a href="mailto:info@avetton.com" className="hover:text-slate-100 transition">
                  info@avetton.com
                </a>
              </p>
              <p>
                Teléfono:{' '}
                <a href="tel:+1234567890" className="hover:text-slate-100 transition">
                  +1 (234) 567-890
                </a>
              </p>
              <p>Disponibles 24/7 para asistirte</p>
            </div>
          </div>
        </div>

        <Separator className="bg-slate-800" />

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-slate-400">
            &copy; 2025 Avetton Studio. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/" className="text-sm text-slate-400 hover:text-slate-100 transition">
              Twitter
            </Link>
            <Link href="/" className="text-sm text-slate-400 hover:text-slate-100 transition">
              Instagram
            </Link>
            <Link href="/" className="text-sm text-slate-400 hover:text-slate-100 transition">
              Facebook
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
