import { defineField, defineArrayMember } from 'sanity'

export const mainImageField = defineField({
  name: 'mainImage',
  title: 'Главное фото',
  type: 'image',
  options: { hotspot: true },
  fields: [
    defineField({
      name: 'alt',
      title: 'Alt текст',
      type: 'string',
      description: 'Описание изображения для SEO и доступности',
      validation: (r) => r.required().warning('Alt текст важен для SEO'),
    }),
  ],
})

export const seoField = defineField({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'SEO заголовок',
      type: 'string',
      description: 'Если не заполнен — используется заголовок статьи. Рекомендуется до 60 символов.',
    }),
    defineField({
      name: 'description',
      title: 'Meta description',
      type: 'text',
      rows: 2,
      description: 'Рекомендуется 120–160 символов.',
    }),
    defineField({
      name: 'noIndex',
      title: 'Скрыть из поиска (noindex)',
      type: 'boolean',
      initialValue: false,
    }),
  ],
})

export const bodyField = defineField({
  name: 'body',
  title: 'Текст статьи',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Обычный текст', value: 'normal' },
        { title: 'Заголовок H2', value: 'h2' },
        { title: 'Заголовок H3', value: 'h3' },
        { title: 'Заголовок H4', value: 'h4' },
        { title: 'Цитата', value: 'blockquote' },
      ],
      marks: {
        decorators: [
          { title: 'Жирный', value: 'strong' },
          { title: 'Курсив', value: 'em' },
        ],
        annotations: [
          defineArrayMember({
            name: 'link',
            type: 'object',
            title: 'Ссылка',
            fields: [
              defineField({
                name: 'href',
                type: 'url',
                title: 'URL',
              }),
              defineField({
                name: 'isSponsored',
                type: 'boolean',
                title: 'Партнёрская ссылка (rel="sponsored")',
                initialValue: false,
              }),
            ],
          }),
        ],
      },
    }),
    defineArrayMember({
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({ name: 'alt', title: 'Alt текст', type: 'string' }),
        defineField({ name: 'caption', title: 'Подпись', type: 'string' }),
      ],
    }),
  ],
})
