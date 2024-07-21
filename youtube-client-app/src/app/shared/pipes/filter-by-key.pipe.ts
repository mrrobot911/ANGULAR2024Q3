import { Pipe, PipeTransform } from '@angular/core'

@Pipe({
  name: 'filterByKey',
})
export class FilterByKeyPipe implements PipeTransform {
  // eslint-disable-next-line class-methods-use-this
  transform<K extends string, V>(items: { key: K; value: V }[], keyToExclude: K): { key: K; value: V }[] {
    if (!items || !keyToExclude) {
      return items
    }
    return items.filter((item) => item.key !== keyToExclude)
  }
}
