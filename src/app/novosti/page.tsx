import type { Metadata } from 'next'
import { sanityClient } from '@/lib/sanity'
import { newsQuery } from '@/lib/queries'
import ArticleCard from '@/components/article/ArticleCard'
import type { Article } from '@/types'

export const revalidate = 3600 // ISR: обновлять каждый час

export const metadata: Metadata = {
  title: 'Новости',
  description: 'Последние новости автомобильного мира',
}

export default async function NewsPage() {
  const news: Article[] = await sanityClient.fetch(newsQuery).catch(() => [])

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Новости</h1>
      {news.length === 0 ? (
        <p className="text-gray-500">Новости скоро появятся</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item) => (
            <ArticleCard key={item._id} article={item} href={`/novosti/${item.slug}`} />
          ))}
        </div>
      )}
    </div>
  )
}
