export interface Category {
  title: string
  image: string
  alt: string
  brand?: string
  subtitle?: string
  meta?: string
  price?: string
  note?: string
}

export interface Product {
  name: string
  price: string
  image: string
  alt: string
}

export interface Testimonial {
  quote: string
  name: string
  role: string
}
