import { Pipe, PipeTransform } from '@angular/core'
import { SearchItem } from '@youtube/models/search-item.model'

@Pipe({
  name: 'containWord',
  standalone: true,
})
export class ContainWordPipe implements PipeTransform {
  // eslint-disable-next-line class-methods-use-this
  transform(value: SearchItem[], word: string) {
    if (word) {
      return value.filter((el) => el.snippet.title.toLowerCase().includes(word))
    }
    return value
  }
}
