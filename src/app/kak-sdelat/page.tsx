import type { Metadata } from 'next'
import { sanityClient } from '@/lib/sanity'
import { howToArticlesQuery } from '@/lib/queries'
import ArticleCard from '@/components/article/ArticleCard'
import type { HowTo } from '@/types'

export const metadata: Metadata = {
  title: 'Как сделать',
  description: 'Инструкции по обслуживанию и ремонту автомобилей',
}

export default async function HowToPage() {
  const articles: HowTo[] = await sanityClient.fetch(howToArticlesQuery).catch(() => [])

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Как сделать</h1>
      {articles.length === 0 ? (
        <p className="text-gray-500">Инструкции скоро появятся</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <ArticleCard key={article._id} article={article} href={`/kak-sdelat/${article.slug}`} />
          ))}
        </div>
      )}
    </div>
  )
}
