import type { Category, Product, Testimonial } from '../types/home'

export const categories: Category[] = [
  {
    title: 'Gucci',
    image:
      'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1200&q=80',
    alt: 'Model wearing pink Gucci sunglasses against clean background',
  },
  {
    title: 'Ray-Ban',
    image:
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=80',
    alt: 'Smiling woman wearing round Ray-Ban sunglasses',
  },
  {
    title: 'Oakley',
    image:
      'https://images.unsplash.com/photo-1618886614638-80e3c103d31a?auto=format&fit=crop&w=1200&q=80',
    alt: 'Man wearing sporty Oakley sunglasses',
  },
  {
    title: 'Prada',
    image:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
    alt: 'Woman wearing black Prada sunglasses',
  },
]

export const products: Product[] = [
  {
    name: 'Regal Titanium Frame',
    price: 'Rs. 5,999',
    image: '/frame1.png',
alt: 'Slim titanium optical frame',
  },
  {
    name: 'Noir Polarized Shades',
    price: 'Rs. 4,299',
    image: '/frame2.png',
alt: 'Slim titanium optical frame',
  },
  {
    name: 'BlueLight Comfort Pro',
    price: 'Rs. 3,499',
    image: '/frame3.png',
alt: 'Slim titanium optical frame',
  },
  {
    name: 'Daily Soft Lens Pack',
    price: 'Rs. 1,299',
    image: '/frame4.png',
alt: 'Slim titanium optical frame',
  },
  {
    name: 'Parse Shaped spaced',
    price: 'Rs. 4,099',
    image: '/frame5.png',
alt: 'Brand New Applied',
  },
]

export const testimonials: Testimonial[] = [
  {
    quote:
      'The frame quality is exceptional. Sahani Opticals made the whole buying process feel effortless and refined.',
    name: 'Ananya Mehta',
    role: 'Architect, Delhi',
  },
  {
    quote:
      'My lenses are crystal clear and super comfortable for long workdays. Truly premium service from consultation to delivery.',
    name: 'Rohan Kapoor',
    role: 'Product Manager, Noida',
  },
  {
    quote:
      'Elegant collection, fair pricing, and thoughtful support. I found a pair that feels tailor-made for me.',
    name: 'Sana Rizvi',
    role: 'Photographer, Lucknow',
  },
]
