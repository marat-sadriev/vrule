import { defineField, defineType } from 'sanity'

export const carBrand = defineType({
  name: 'carBrand',
  title: 'Марка',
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
      name: 'logo',
      title: 'Логотип',
      type: 'image',
      fields: [
        defineField({ name: 'alt', title: 'Alt текст', type: 'string' }),
      ],
    }),
    defineField({
      name: 'country',
      title: 'Страна',
      type: 'string',
    }),
    defineField({
      name: 'description',
      title: 'Описание',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: {
    select: { title: 'name', media: 'logo' },
  },
})
