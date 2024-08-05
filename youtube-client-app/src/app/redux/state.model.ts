import { SearchItem } from '@youtube/models/search-item.model'

export interface VideoState {
  videos: SearchItem[] | null
  isFetched: boolean
  isLoading: boolean
  error: Error | null
}
