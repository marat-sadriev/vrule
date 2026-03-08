import type { Metadata } from 'next'

const SITE_NAME = 'VRule — автомобильный журнал'
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://vrule.ru'

export function buildMetadata({
  title,
  description,
  image,
  noIndex,
}: {
  title?: string
  description?: string
  image?: string
  noIndex?: boolean
}): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME

  return {
    title: fullTitle,
    description,
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      siteName: SITE_NAME,
      locale: 'ru_RU',
      type: 'website',
      ...(image && { images: [{ url: image }] }),
    },
    alternates: {
      canonical: SITE_URL,
    },
  }
}
