'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ChevronLeft, ShoppingCart, Check } from 'lucide-react'
import Header from '@/components/header'
import Footer from '@/components/footer'
import type { Product } from '@/types'
import { useParams } from 'next/navigation'
export default function ProductPage() {

   const params = useParams()
  const id = params.id as string
  const [product, setProduct] = useState<Product | null>(null)
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [added, setAdded] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/data.json')
        const jsonData = await response.json()
     const prod = jsonData.featured.find(
  (p: Product) => p.id === parseInt(id)
)
        setProduct(prod)
        setAllProducts(jsonData.featured)
      } catch (error) {
        console.error('Error loading data:', error)
      }
    }
    fetchData()
  }, [id])

  const handleAddToCart = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const relatedProducts = allProducts.filter(
    (p) => p.category === product?.category && p.id !== product?.id
  )

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div>Cargando producto...</div>
      </div>
    )
  }

  return (
    <main className="bg-white">
      <Header />

      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-4 py-4">
        <Link
          href="/"
          className="inline-flex items-center text-slate-600 hover:text-slate-900 transition"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Volver al catálogo
        </Link>
      </div>

      {/* Product Detail */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="flex flex-col gap-4">
            <div className="relative aspect-square overflow-hidden rounded-lg bg-slate-100">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="relative aspect-square overflow-hidden rounded bg-slate-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded bg-slate-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover opacity-50"
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded bg-slate-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover opacity-50"
                />
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-between">
            <div>
              <Badge variant="outline" className="mb-4">
                {product.category.toUpperCase()}
              </Badge>
              <h1 className="text-5xl font-light text-slate-900 mb-4">{product.name}</h1>
              <p className="text-lg text-slate-600 mb-8">{product.description}</p>

              {/* Price */}
              <div className="mb-8">
                <p className="text-slate-600 text-sm mb-2">Precio</p>
                <p className="text-4xl font-light text-slate-900">
                  ${product.price.toFixed(2)} <span className="text-xl text-slate-500">{product.currency}</span>
                </p>
              </div>

              {/* Stock Status */}
              <div className="mb-8">
                {product.stock ? (
                  <Badge variant="default" className="bg-emerald-600 hover:bg-emerald-700">
                    En stock
                  </Badge>
                ) : (
                  <Badge variant="destructive">Agotado</Badge>
                )}
              </div>

              {/* Specifications */}
              <div className="mb-12">
                <h3 className="text-lg font-light text-slate-900 mb-4">Especificaciones</h3>
                <div className="space-y-3">
                  <div className="flex justify-between py-3 border-b border-slate-200">
                    <span className="text-slate-600">Material</span>
                    <span className="font-light text-slate-900">{product.details.material}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-slate-200">
                    <span className="text-slate-600">Dimensiones</span>
                    <span className="font-light text-slate-900">{product.details.dimensions}</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-slate-200">
                    <span className="text-slate-600">Peso</span>
                    <span className="font-light text-slate-900">{product.details.weight}</span>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="mb-12">
                <h3 className="text-lg font-light text-slate-900 mb-4">Características</h3>
                <ul className="space-y-2">
                  {product.details.features.map((feature, index) => (
                    <li key={index} className="flex items-center text-slate-600">
                      <Check className="w-5 h-5 mr-3 text-emerald-600" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA Button */}
            <Button
              size="lg"
              className={`w-full transition-all ${
                product.stock
                  ? 'bg-slate-900 hover:bg-slate-800'
                  : 'bg-slate-400 cursor-not-allowed'
              }`}
              disabled={!product.stock}
              onClick={handleAddToCart}
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              {added ? 'Agregado al carrito' : 'Agregar al carrito'}
            </Button>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-slate-50 py-16 px-4 mt-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-light text-slate-900 mb-8">Productos Relacionados</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.map((relatedProduct) => (
                <Link key={relatedProduct.id} href={`/producto/${relatedProduct.id}`}>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
                    <div className="relative aspect-square overflow-hidden bg-slate-100">
                      <Image
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        fill
                        className="object-cover hover:scale-105 transition-transform"
                      />
                      {!relatedProduct.stock && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <Badge variant="destructive">Agotado</Badge>
                        </div>
                      )}
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-light text-slate-900 mb-2">
                        {relatedProduct.name}
                      </h3>
                      <span className="text-2xl font-light text-slate-900">
                        ${relatedProduct.price.toFixed(2)}
                      </span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}
