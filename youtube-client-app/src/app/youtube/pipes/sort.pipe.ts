import { Pipe, PipeTransform } from '@angular/core'
import { SearchItem } from '@youtube/models/search-item.model'
import { ButtonSortName } from '@shared/enums/button-sort-name.enum'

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

  private sortMap: Map<ButtonSortName, SortFunction> = new Map<ButtonSortName, SortFunction>([
    [
      ButtonSortName.CountAsc,
      (val) => val.sort((a, b) => Number(a.statistics.viewCount) - Number(b.statistics.viewCount)),
    ],
    [
      ButtonSortName.CountDesc,
      (val) => val.sort((a, b) => Number(b.statistics.viewCount) - Number(a.statistics.viewCount)),
    ],
    [ButtonSortName.DateAsc, (val) => val.sort((a, b) => SortPipe.getDate(b) - SortPipe.getDate(a))],
    [ButtonSortName.DateDesc, (val) => val.sort((a, b) => SortPipe.getDate(a) - SortPipe.getDate(b))],
    [ButtonSortName.NoSort, (val) => val],
  ])

  transform(value: SearchItem[], params: ButtonSortName): SearchItem[] {
    const sortFn = this.sortMap.get(params)
    return sortFn ? sortFn(value) : value
  }
}
