import { Pipe, PipeTransform } from '@angular/core'
import { SearchItem } from '../search-item.model'

@Pipe({
  name: 'contains',
  standalone: true,
})
export class ContainsPipe implements PipeTransform {
  private cache = ''

  private static getDate(value: SearchItem) {
    return new Date(value.snippet.publishedAt).getTime()
  }

  transform(value: SearchItem[], params?: Array<string>) {
    if (params) {
      const [cash] = params
      if (cash === 'search') {
        this.cache = ''
        return value.filter((el) => el.snippet.title.includes(params[1]))
      }
      if (cash !== this.cache && cash === 'count') {
        this.cache = cash
        return value.sort((a, b) => Number(a.statistics.viewCount) - Number(b.statistics.viewCount))
      }
      if (cash === this.cache && cash === 'count') {
        this.cache = ''
        return value.sort((a, b) => Number(b.statistics.viewCount) - Number(a.statistics.viewCount))
      }
      if (cash !== this.cache && cash === 'date') {
        this.cache = cash
        return value.sort((a, b) => ContainsPipe.getDate(a) - ContainsPipe.getDate(b))
      }
      if (cash === this.cache && cash === 'date') {
        this.cache = ''
        return value.sort((a, b) => ContainsPipe.getDate(b) - ContainsPipe.getDate(a))
      }
    }
    return value
  }
}
