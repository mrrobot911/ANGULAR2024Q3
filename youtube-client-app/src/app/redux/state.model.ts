import { SearchItem } from '@youtube/models/search-item.model'

export interface VideoState {
  videos: SearchItem[] | []
  actualPage: number
  slug: number
  isFetched: boolean
  isLoading: boolean
  error: Error | null
}
