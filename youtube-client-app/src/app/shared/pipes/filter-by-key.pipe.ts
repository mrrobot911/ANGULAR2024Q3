import { Pipe, PipeTransform } from '@angular/core'

@Pipe({
  name: 'filterByKey',
})
export class FilterByKeyPipe<T> implements PipeTransform {
  // eslint-disable-next-line class-methods-use-this
  transform(items: { key: string; value: T }[], keyToExclude: string): { key: string; value: T }[] {
    if (!items || !keyToExclude) {
      return items
    }
    return items.filter((item) => item.key !== keyToExclude)
  }
}
