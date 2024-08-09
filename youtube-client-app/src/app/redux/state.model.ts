import { CustomSearchItem } from '@youtube/models/custom-search-item.model'
import { SearchItem } from '@youtube/models/search-item.model'

export interface VideoState {
  videos: Array<SearchItem | CustomSearchItem>
  favoriteVideos: SearchItem[]
  customVideos: CustomSearchItem[]
  actualPage: number
  totalDownlodPages: number
  nextPageToken: string
  slug: number
  isFetched: boolean
  isLoading: boolean
  error: string | null
}
