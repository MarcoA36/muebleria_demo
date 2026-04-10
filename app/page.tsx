'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Header from '@/components/header'
import Footer from '@/components/footer'
import type { Product, Category } from '@/types'

export default function Home() {
  const [data, setData] = useState<any>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/data.json')
        const jsonData = await response.json()
        setData(jsonData)
        setProducts(jsonData.featured)
        setCategories(jsonData.categories)
      } catch (error) {
        console.error('Error loading data:', error)
      }
    }
    fetchData()
  }, [])

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">Cargando...</div>
      </div>
    )
  }

  return (
    <main className="bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-slate-50 to-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Badge variant="outline" className="mb-4">
            {data.season}
          </Badge>
          <h1 className="text-5xl md:text-6xl font-light tracking-tight mb-4 text-slate-900">
            {data.tagline}
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            {data.hero.title}
          </p>
          <Link href="#products">
            <Button size="lg" className="bg-slate-900 hover:bg-slate-800">
              Ver todos los productos
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Products Section */}
      <section id="products" className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl font-light text-slate-900 mb-2">Los más elegidos</h2>
            <p className="text-slate-600">Nuestros productos más populares y destacados</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Link key={product.id} href={`/producto/${product.id}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
                  <div className="relative aspect-square overflow-hidden bg-slate-100">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover hover:scale-105 transition-transform"
                    />
                    {!product.stock && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <Badge variant="destructive" className="text-white">
                          Agotado
                        </Badge>
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-light text-slate-900 mb-2">{product.name}</h3>
                    <p className="text-slate-600 text-sm mb-4 flex-grow">
                      {product.description}
                    </p>
                    <div className="flex items-end justify-between">
                      <span className="text-2xl font-light text-slate-900">
                        ${product.price.toFixed(2)}
                      </span>
                      <span className="text-sm text-slate-500">{product.currency}</span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-slate-50 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl font-light text-slate-900 mb-2">Nuestros Materiales</h2>
            <p className="text-slate-600">Descubre la calidad de nuestros materiales premium</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Card
                key={category.id}
                className="p-8 text-center hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="text-2xl font-light text-slate-900 mb-2">{category.name}</h3>
                <p className="text-slate-600">{category.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {data.benefits.map((benefit: any, index: number) => (
              <div key={index} className="text-center">
                <h3 className="text-lg font-light text-slate-900 mb-2">{benefit.title}</h3>
                <p className="text-slate-600 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
