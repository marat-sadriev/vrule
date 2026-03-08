import { defineField, defineType } from 'sanity'
import { mainImageField, seoField, bodyField } from './_shared'

export const review = defineType({
  name: 'review',
  title: 'Обзор',
  type: 'document',
  groups: [
    { name: 'content', title: 'Контент', default: true },
    { name: 'car', title: 'Автомобиль' },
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
      description: 'Отображается в карточке статьи и как meta description по умолчанию',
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

    // Автомобиль
    defineField({
      name: 'car',
      title: 'Автомобиль',
      type: 'reference',
      to: [{ type: 'carModel' }],
      group: 'car',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'rating',
      title: 'Оценка (1–10)',
      type: 'number',
      group: 'car',
      validation: (r) => r.required().min(1).max(10),
    }),
    defineField({
      name: 'pros',
      title: 'Плюсы',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'car',
    }),
    defineField({
      name: 'cons',
      title: 'Минусы',
      type: 'array',
      of: [{ type: 'string' }],
      group: 'car',
    }),
    defineField({
      name: 'verdict',
      title: 'Вердикт',
      type: 'text',
      rows: 3,
      group: 'car',
      description: 'Итоговый вывод по автомобилю',
    }),
    defineField({
      name: 'specs',
      title: 'Технические характеристики',
      type: 'object',
      group: 'car',
      fields: [
        defineField({ name: 'engine', title: 'Двигатель', type: 'string', description: 'Например: 2.0 TSI 190 л.с.' }),
        defineField({ name: 'transmission', title: 'КПП', type: 'string' }),
        defineField({ name: 'drive', title: 'Привод', type: 'string' }),
        defineField({ name: 'acceleration', title: 'Разгон 0–100 км/ч (сек)', type: 'number' }),
        defineField({ name: 'fuelConsumption', title: 'Расход топлива (л/100км)', type: 'number' }),
        defineField({ name: 'price', title: 'Цена (₽)', type: 'number' }),
      ],
    }),

    { ...seoField, group: 'seo' },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'car.name',
      media: 'mainImage',
    },
  },
  orderings: [
    {
      title: 'Дата публикации (новые)',
      name: 'publishedAtDesc',
      by: [{ field: 'publishedAt', direction: 'desc' }],
    },
  ],
})
