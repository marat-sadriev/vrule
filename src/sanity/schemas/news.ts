import { defineField, defineType } from 'sanity'
import { mainImageField, seoField, bodyField } from './_shared'

export const news = defineType({
  name: 'news',
  title: 'Новость',
  type: 'document',
  groups: [
    { name: 'content', title: 'Контент', default: true },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Заголовок',
      type: 'string',
      group: 'content',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL',
      type: 'slug',
      group: 'content',
      options: { source: 'title' },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Краткое описание',
      type: 'text',
      rows: 2,
      group: 'content',
    }),
    { ...mainImageField, group: 'content' },
    defineField({
      name: 'author',
      title: 'Автор',
      type: 'reference',
      to: [{ type: 'author' }],
      group: 'content',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Дата публикации',
      type: 'datetime',
      group: 'content',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'updatedAt',
      title: 'Дата обновления',
      type: 'datetime',
      group: 'content',
    }),
    { ...bodyField, group: 'content' },

    { ...seoField, group: 'seo' },
  ],
  preview: {
    select: { title: 'title', media: 'mainImage' },
  },
  orderings: [
    {
      title: 'Дата публикации (новые)',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
})
