import { author } from './author'
import { carBrand } from './carBrand'
import { carModel } from './carModel'
import { review } from './review'
import { howTo } from './howTo'
import { news } from './news'

export const schemaTypes = [
  // Справочники
  author,
  carBrand,
  carModel,
  // Контент
  review,
  howTo,
  news,
]
