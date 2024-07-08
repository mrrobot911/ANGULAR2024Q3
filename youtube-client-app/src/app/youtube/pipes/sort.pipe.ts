import { Pipe, PipeTransform } from '@angular/core'
import { SearchItem } from '../models/search-item.model'

interface SortFunction {
  (val: SearchItem[]): SearchItem[]
}
@Pipe({
  name: 'sort',
  standalone: true,
})
export class SortPipe implements PipeTransform {
  private static getDate(value: SearchItem) {
    return new Date(value.snippet.publishedAt).getTime()
  }

  private sortMap = new Map<string, SortFunction>([
    ['countAsc', (val) => val.sort((a, b) => Number(a.statistics.viewCount) - Number(b.statistics.viewCount))],
    ['countDesc', (val) => val.sort((a, b) => Number(b.statistics.viewCount) - Number(a.statistics.viewCount))],
    ['dateAsc', (val) => val.sort((a, b) => SortPipe.getDate(b) - SortPipe.getDate(a))],
    ['dateDesc', (val) => val.sort((a, b) => SortPipe.getDate(a) - SortPipe.getDate(b))],
  ])

  transform(value: SearchItem[], params: string) {
    const sortFn = this.sortMap.get(params)
    return sortFn ? sortFn(value) : value
  }
}
