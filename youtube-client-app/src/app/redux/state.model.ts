import { SearchItem } from '@youtube/models/search-item.model'

export interface VideoState {
  videos: SearchItem[]
  favorite: SearchItem[]
  actualPage: number
  slug: number
  isFetched: boolean
  isLoading: boolean
  error: string | null
}
