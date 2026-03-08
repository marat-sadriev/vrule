import { groq } from 'next-sanity'

const imageFields = groq`
  _type,
  asset,
  alt
`

const authorFields = groq`
  _id,
  name,
  "slug": slug.current,
  bio,
  image { ${imageFields} }
`

const articleCardFields = groq`
  _id,
  title,
  "slug": slug.current,
  excerpt,
  mainImage { ${imageFields} },
  publishedAt,
  "author": author->{ ${authorFields} }
`

export const reviewsQuery = groq`
  *[_type == "review"] | order(publishedAt desc) {
    ${articleCardFields},
    rating,
    "car": car->{ _id, name, "slug": slug.current, "brand": brand->{ name, "slug": slug.current } }
  }
`

export const reviewBySlugQuery = groq`
  *[_type == "review" && slug.current == $slug][0] {
    ${articleCardFields},
    body,
    updatedAt,
    rating,
    pros,
    cons,
    verdict,
    "car": car->{ _id, name, "slug": slug.current, "brand": brand->{ name, "slug": slug.current } },
    seo
  }
`

export const howToArticlesQuery = groq`
  *[_type == "howTo"] | order(publishedAt desc) {
    ${articleCardFields}
  }
`

export const howToBySlugQuery = groq`
  *[_type == "howTo" && slug.current == $slug][0] {
    ${articleCardFields},
    body,
    updatedAt,
    steps[] {
      title,
      description,
      image { ${imageFields} }
    },
    seo
  }
`

export const newsQuery = groq`
  *[_type == "news"] | order(publishedAt desc) {
    ${articleCardFields}
  }
`

export const newsBySlugQuery = groq`
  *[_type == "news" && slug.current == $slug][0] {
    ${articleCardFields},
    body,
    updatedAt,
    seo
  }
`

export const allSlugsQuery = (type: string) => groq`
  *[_type == "${type}"]{ "slug": slug.current }
`
