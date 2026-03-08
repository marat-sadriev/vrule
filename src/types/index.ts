export interface SanityImage {
  _type: 'image'
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  asset: any
  alt?: string
}

export interface Author {
  _id: string
  name: string
  slug: string
  bio?: string
  image?: SanityImage
}

export interface CarBrand {
  _id: string
  name: string
  slug: string
  logo?: SanityImage
}

export interface CarModel {
  _id: string
  name: string
  slug: string
  brand: CarBrand
  years?: number[]
}

export interface Article {
  _id: string
  title: string
  slug: string
  excerpt?: string
  mainImage?: SanityImage
  author?: Author
  publishedAt: string
  updatedAt?: string
  categories?: string[]
  body: unknown[] // Portable Text
  seo?: {
    title?: string
    description?: string
    noIndex?: boolean
  }
}

export interface Review extends Article {
  car: CarModel
  rating: number // 1-10
  pros?: string[]
  cons?: string[]
  verdict?: string
}

export interface HowTo extends Article {
  steps: {
    title: string
    description: string
    image?: SanityImage
  }[]
}
