import { Pipe, PipeTransform } from '@angular/core'

@Pipe({
  name: 'contains',
})
export class ContainsPipe implements PipeTransform {
  a = ''

  transform() {
    return this.a
  }
}
