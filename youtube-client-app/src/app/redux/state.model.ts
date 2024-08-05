import { SearchResponce } from '@youtube/models/search-response.model'

export interface VideoState {
  videos: SearchResponce[] | null
  isFetched: boolean
  isLoading: boolean
  error: Error | null
}
