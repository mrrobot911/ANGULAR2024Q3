import { Pipe, PipeTransform } from '@angular/core'
import { CustomSearchItem } from '@youtube/models/custom-search-item.model'
import { SearchItem } from '@youtube/models/search-item.model'

@Pipe({
  name: 'containWord',
  standalone: true,
})
export class ContainWordPipe implements PipeTransform {
  transform(value: Array<SearchItem | CustomSearchItem>, word: string) {
    if (word) {
      return value.filter((el) => el.snippet.title.toLowerCase().includes(word))
    }
    return value
  }
}
