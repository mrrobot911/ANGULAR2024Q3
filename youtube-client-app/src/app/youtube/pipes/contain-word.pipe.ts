import { Pipe, PipeTransform } from '@angular/core'
import { SearchItem } from '../models/search-item.model'

@Pipe({
  name: 'containWord',
  standalone: true,
})
export class ContainWordPipe implements PipeTransform {
  // eslint-disable-next-line class-methods-use-this
  transform(value: SearchItem[], params: Array<string>) {
    if (params) {
      const [, word] = params
      if (word) {
        return value.filter((el) => el.snippet.title.toLowerCase().includes(word))
      }
    }
    return value
  }
}
