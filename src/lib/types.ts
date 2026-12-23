export type SanityImage = {
  asset?: { _ref: string }
  hotspot?: { x: number; y: number }
}

export type Category = { _id?: string; title: string; slug: string }

export type Post = {
  _id: string
  title: string
  slug: string
  excerpt?: string
  publishedAt: string
  views?: number
  image?: SanityImage
  category?: Category
  body?: any[]
    author?: string
  _updatedAt?: string
}

export type Breaking = { _id: string; text: string }

export type Video = {
  _id: string
  title: string
  youtubeUrl?: string
  duration?: string
  date?: string
  image?: SanityImage
}

export type CommunityEvent = {
  _id: string
  title: string
  date: string
  time?: string
  venue?: string
}

export type Property = {
  _id: string
  title: string
  price?: string
  city?: string
  beds?: number
  baths?: number
  sqft?: number
  image?: SanityImage
}

export type Rental = Omit<Property, 'sqft'>

export type ClassItem = { _id: string; title: string; phone?: string; image?: SanityImage }

export type Restaurant = {
  _id: string
  name: string
  tagline?: string
  offer?: string
  address?: string
  phone?: string
  image?: SanityImage
}

export type Business = {
  _id: string
  name: string
  category?: string
  phone?: string
  address?: string
}
