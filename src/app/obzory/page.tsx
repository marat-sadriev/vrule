import type { Metadata } from 'next'
import { sanityClient } from '@/lib/sanity'
import { reviewsQuery } from '@/lib/queries'
import ArticleCard from '@/components/article/ArticleCard'
import type { Review } from '@/types'

export const metadata: Metadata = {
  title: 'Обзоры автомобилей',
  description: 'Подробные тест-драйвы и обзоры новых и подержанных автомобилей',
}

export default async function ReviewsPage() {
  const reviews: Review[] = await sanityClient.fetch(reviewsQuery).catch(() => [])

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Обзоры автомобилей</h1>
      {reviews.length === 0 ? (
        <p className="text-gray-500">Обзоры скоро появятся</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <ArticleCard key={review._id} article={review} href={`/obzory/${review.slug}`} />
          ))}
        </div>
      )}
    </div>
  )
}
