import { defineField, defineType } from 'sanity'

export const carModel = defineType({
  name: 'carModel',
  title: 'Модель',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Название',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      title: 'URL',
      type: 'slug',
      options: { source: 'name' },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'brand',
      title: 'Марка',
      type: 'reference',
      to: [{ type: 'carBrand' }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'years',
      title: 'Годы производства',
      type: 'array',
      of: [{ type: 'number' }],
      description: 'Например: 2020, 2021, 2022, 2023',
    }),
    defineField({
      name: 'bodyType',
      title: 'Тип кузова',
      type: 'string',
      options: {
        list: [
          { title: 'Седан', value: 'sedan' },
          { title: 'Хэтчбек', value: 'hatchback' },
          { title: 'Универсал', value: 'wagon' },
          { title: 'Внедорожник / SUV', value: 'suv' },
          { title: 'Кроссовер', value: 'crossover' },
          { title: 'Купе', value: 'coupe' },
          { title: 'Минивэн', value: 'minivan' },
          { title: 'Пикап', value: 'pickup' },
        ],
      },
    }),
    defineField({
      name: 'priceFrom',
      title: 'Цена от (₽)',
      type: 'number',
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'brand.name' },
  },
})
