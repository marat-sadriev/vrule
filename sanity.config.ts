import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './src/sanity/schemas'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? 'placeholder'
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'

export default defineConfig({
  name: 'vrule-studio',
  title: 'VRule CMS',
  projectId,
  dataset,
  basePath: '/studio',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Контент')
          .items([
            S.listItem().title('Обзоры').schemaType('review').child(
              S.documentList().title('Обзоры').filter('_type == "review"')
            ),
            S.listItem().title('Инструкции').schemaType('howTo').child(
              S.documentList().title('Инструкции').filter('_type == "howTo"')
            ),
            S.listItem().title('Новости').schemaType('news').child(
              S.documentList().title('Новости').filter('_type == "news"')
            ),
            S.divider(),
            S.listItem().title('Марки').schemaType('carBrand').child(
              S.documentList().title('Марки').filter('_type == "carBrand"')
            ),
            S.listItem().title('Модели').schemaType('carModel').child(
              S.documentList().title('Модели').filter('_type == "carModel"')
            ),
            S.divider(),
            S.listItem().title('Авторы').schemaType('author').child(
              S.documentList().title('Авторы').filter('_type == "author"')
            ),
          ]),
    }),
    visionTool(), // GROQ-запросы прямо из Studio
  ],

  schema: {
    types: schemaTypes,
  },
})
