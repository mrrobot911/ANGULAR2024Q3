import { SearchItem, SearchItemDTO } from './search-item.model'

interface PageInfo {
  totalResults: number
  resultsPerPage: number
}

export interface SearchResponce {
  kind: string
  etag: string
  pageInfo: PageInfo
  items: Array<SearchItem>
}

export interface SearchResponceDTO {
  kind: string
  etag: string
  pageInfo: PageInfo
  items: Array<SearchItemDTO>
}
