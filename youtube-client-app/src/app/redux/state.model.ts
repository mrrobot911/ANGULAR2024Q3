import { CustomSearchItem } from '@youtube/models/custom-search-item.model'
import { SearchItem } from '@youtube/models/search-item.model'

export interface VideoState {
  videos: Array<SearchItem | CustomSearchItem>
  favoriteVideos: SearchItem[]
  videoById: {
    success: SearchItem | CustomSearchItem | null
    failure: string
  }
  customVideos: CustomSearchItem[]
  actualPage: number
  totalDownlodPages: number
  nextPageToken: string
  slug: number
  isLoading: boolean
  error: string | null
}
