import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { sanityClient, urlFor } from '@/lib/sanity'
import { reviewBySlugQuery, allSlugsQuery } from '@/lib/queries'
import type { Review } from '@/types'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  try {
    const slugs: { slug: string }[] = await sanityClient.fetch(allSlugsQuery('review'))
    return slugs.map(({ slug }) => ({ slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const review: Review | null = await sanityClient.fetch(reviewBySlugQuery, { slug })
  if (!review) return {}
  return {
    title: review.seo?.title ?? review.title,
    description: review.seo?.description ?? review.excerpt,
  }
}

export default async function ReviewPage({ params }: Props) {
  const { slug } = await params
  const review: Review | null = await sanityClient.fetch(reviewBySlugQuery, { slug })
  if (!review) notFound()

  const imageUrl = review.mainImage
    ? urlFor(review.mainImage.asset).width(1200).height(630).fit('crop').url()
    : null

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Review',
    name: review.title,
    reviewRating: {
      '@type': 'Rating',
      ratingValue: review.rating,
      bestRating: 10,
    },
    itemReviewed: {
      '@type': 'Car',
      name: `${review.car?.brand?.name} ${review.car?.name}`,
    },
    author: review.author
      ? { '@type': 'Person', name: review.author.name }
      : undefined,
    datePublished: review.publishedAt,
    dateModified: review.updatedAt ?? review.publishedAt,
  }

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="mb-8">
        <div className="text-sm text-blue-600 mb-2">
          {review.car?.brand?.name} / {review.car?.name}
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">{review.title}</h1>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          {review.author && <span>{review.author.name}</span>}
          <time dateTime={review.publishedAt}>
            {new Date(review.publishedAt).toLocaleDateString('ru-RU', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </time>
          <span className="font-semibold text-gray-900">
            Оценка: {review.rating}/10
          </span>
        </div>
      </header>

      {imageUrl && (
        <div className="relative aspect-video rounded-xl overflow-hidden mb-8">
          <Image
            src={imageUrl}
            alt={review.mainImage?.alt ?? review.title}
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
            priority
            className="object-cover"
          />
        </div>
      )}

      {/* Контент из Sanity Portable Text будет добавлен с @portabletext/react */}
      <div className="prose prose-lg max-w-none" />
    </article>
  )
}
