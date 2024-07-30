import { Pipe, PipeTransform } from '@angular/core'
import { SearchItem } from '@youtube/models/search-item.model'
import { ButtonSortName } from '@shared/enums/button-sort-name.enum'
import { SortFunction } from '@shared/models/sort-function.model'

@Pipe({
  name: 'sort',
  standalone: true,
})
export class SortPipe implements PipeTransform {
  private static getDate(value: SearchItem) {
    return new Date(value.snippet.publishedAt).getTime()
  }

  private static sortValue<T>(value: T[], sortDirection: 1 | -1, valueExtractor: (item: T) => number): T[] {
    return value.sort((a, b) => (valueExtractor(a) - valueExtractor(b)) * sortDirection)
  }

  private sortMap: Map<ButtonSortName, SortFunction> = new Map<ButtonSortName, SortFunction>([
    [ButtonSortName.CountAsc, (val) => SortPipe.sortValue(val, 1, (item) => Number(item.statistics.viewCount))],
    [ButtonSortName.CountDesc, (val) => SortPipe.sortValue(val, -1, (item) => Number(item.statistics.viewCount))],
    [ButtonSortName.DateAsc, (val) => SortPipe.sortValue(val, -1, (item) => SortPipe.getDate(item))],
    [ButtonSortName.DateDesc, (val) => SortPipe.sortValue(val, 1, (item) => SortPipe.getDate(item))],
    [ButtonSortName.NoSort, (val) => val],
  ])

  transform(value: SearchItem[], params: ButtonSortName): SearchItem[] {
    const sortFn = this.sortMap.get(params)
    return sortFn ? sortFn(value) : value
  }
}
