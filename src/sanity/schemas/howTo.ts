import { defineField, defineType } from 'sanity'
import { mainImageField, seoField, bodyField } from './_shared'

export const howTo = defineType({
  name: 'howTo',
  title: 'Инструкция (Как сделать)',
  type: 'document',
  groups: [
    { name: 'content', title: 'Контент', default: true },
    { name: 'steps', title: 'Шаги' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Заголовок',
      type: 'string',
      group: 'content',
      description: 'Начинайте с "Как": "Как заменить масло в Toyota Camry"',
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
    defineField({
      name: 'difficulty',
      title: 'Сложность',
      type: 'string',
      group: 'content',
      options: {
        list: [
          { title: 'Легко (сам дома)', value: 'easy' },
          { title: 'Средне (нужны инструменты)', value: 'medium' },
          { title: 'Сложно (лучше в сервис)', value: 'hard' },
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'timeEstimate',
      title: 'Время выполнения',
      type: 'string',
      group: 'content',
      description: 'Например: 30 минут, 2 часа',
    }),
    { ...bodyField, group: 'content' },

    // Шаги (для HowTo Schema.org)
    defineField({
      name: 'steps',
      title: 'Шаги',
      type: 'array',
      group: 'steps',
      description: 'Пошаговые инструкции — используются для Schema.org HowTo разметки',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'title', title: 'Название шага', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'description', title: 'Описание', type: 'text', rows: 3 }),
            defineField({
              name: 'image',
              title: 'Фото шага',
              type: 'image',
              options: { hotspot: true },
              fields: [defineField({ name: 'alt', title: 'Alt текст', type: 'string' })],
            }),
          ],
          preview: {
            select: { title: 'title', media: 'image' },
          },
        },
      ],
    }),

    { ...seoField, group: 'seo' },
  ],
  preview: {
    select: { title: 'title', media: 'mainImage' },
  },
})
