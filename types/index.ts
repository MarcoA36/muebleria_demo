export interface ProductDetails {
  material: string
  dimensions: string
  weight: string
  features: string[]
}

export interface Product {
  id: number
  name: string
  price: number
  currency: string
  image: string
  category: string
  stock: boolean
  description: string
  details: ProductDetails
}

export interface Category {
  id: string
  name: string
  description: string
  icon: string
}

export interface Benefit {
  title: string
  description: string
}

export interface StoreData {
  brand: string
  tagline: string
  season: string
  hero: {
    title: string
    subtitle: string
  }
  categories: Category[]
  featured: Product[]
  benefits: Benefit[]
}
