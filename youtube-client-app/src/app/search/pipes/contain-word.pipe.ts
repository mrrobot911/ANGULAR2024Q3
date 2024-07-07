import { Pipe, PipeTransform } from '@angular/core'
import { SearchItem } from '../search-item.model'

@Pipe({
  name: 'containWord',
  standalone: true,
})
export class ContainWordPipe implements PipeTransform {
  lastWord = ''

  transform(value: SearchItem[], params?: Array<string>) {
    if (params) {
      const [, word] = params
      if (word) {
        this.lastWord = word
        return value.filter((el) => el.snippet.title.toLowerCase().includes(this.lastWord))
      }
    }
    return value
  }
}
