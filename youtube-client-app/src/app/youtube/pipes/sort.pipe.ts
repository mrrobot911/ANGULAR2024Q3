import { Pipe, PipeTransform } from '@angular/core'
import { SearchItem } from '../models/search-item.model'
import { ButtonName } from '../../shared/enums/buttonName'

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

  private sortMap: Map<ButtonName, SortFunction> = new Map<ButtonName, SortFunction>([
    [
      ButtonName.CountAsc,
      (val) => val.sort((a, b) => Number(a.statistics.viewCount) - Number(b.statistics.viewCount)),
    ],
    [
      ButtonName.CountDesc,
      (val) => val.sort((a, b) => Number(b.statistics.viewCount) - Number(a.statistics.viewCount)),
    ],
    [ButtonName.DateAsc, (val) => val.sort((a, b) => SortPipe.getDate(b) - SortPipe.getDate(a))],
    [ButtonName.DateDesc, (val) => val.sort((a, b) => SortPipe.getDate(a) - SortPipe.getDate(b))],
    [ButtonName.NoSort, (val) => val],
  ])

  transform(value: SearchItem[], params: ButtonName): SearchItem[] {
    const sortFn = this.sortMap.get(params)
    return sortFn ? sortFn(value) : value
  }
}
