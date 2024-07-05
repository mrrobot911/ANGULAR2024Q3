import { Pipe, PipeTransform } from '@angular/core'
import { SearchItem } from '../search-item.model'

@Pipe({
  name: 'contains',
  standalone: true,
})
export class ContainsPipe implements PipeTransform {
  cache = ''

  private static getDate(value: SearchItem) {
    return new Date(value.snippet.publishedAt).getTime()
  }

  transform(value: SearchItem[], params?: Array<string>) {
    if (params) {
      if (params[0] === 'search') {
        this.cache = ''
        return value.filter((el) => el.snippet.title.includes(params[1]))
      }
      if (params[0] !== this.cache && params[0] === 'count') {
        const [cash] = params
        this.cache = cash
        return value.sort((a, b) => Number(a.statistics.viewCount) - Number(b.statistics.viewCount))
      }
      if (params[0] === this.cache && params[0] === 'count') {
        this.cache = ''
        return value.sort((a, b) => Number(b.statistics.viewCount) - Number(a.statistics.viewCount))
      }
      if (params[0] !== this.cache && params[0] === 'date') {
        const [cash] = params
        this.cache = cash
        return value.sort((a, b) => ContainsPipe.getDate(a) - ContainsPipe.getDate(b))
      }
      if (params[0] === this.cache && params[0] === 'date') {
        this.cache = ''
        return value.sort((a, b) => ContainsPipe.getDate(b) - ContainsPipe.getDate(a))
      }
    }
    return value
  }
}
