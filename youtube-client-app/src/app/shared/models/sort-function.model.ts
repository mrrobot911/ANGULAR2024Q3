import { SearchItem } from '@youtube/models/search-item.model'

export interface SortFunction {
  (val: SearchItem[]): SearchItem[]
}
