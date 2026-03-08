import Link from 'next/link'
import Image from 'next/image'
import type { Article } from '@/types'
import { urlFor } from '@/lib/sanity'

interface Props {
  article: Article
  href: string
}

export default function ArticleCard({ article, href }: Props) {
  const imageUrl = article.mainImage
    ? urlFor(article.mainImage.asset).width(640).height(360).fit('crop').url()
    : null

  return (
    <article className="group">
      <Link href={href}>
        {imageUrl && (
          <div className="relative aspect-video overflow-hidden rounded-lg bg-gray-100 mb-3">
            <Image
              src={imageUrl}
              alt={article.mainImage?.alt ?? article.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform group-hover:scale-105"
            />
          </div>
        )}
        <h2 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
          {article.title}
        </h2>
      </Link>
      {article.excerpt && (
        <p className="mt-1 text-sm text-gray-600 line-clamp-2">{article.excerpt}</p>
      )}
      <time className="mt-2 block text-xs text-gray-400" dateTime={article.publishedAt}>
        {new Date(article.publishedAt).toLocaleDateString('ru-RU', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })}
      </time>
    </article>
  )
}
