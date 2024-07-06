import { Pipe, PipeTransform } from '@angular/core'

@Pipe({
  name: 'abbreviatedViews',
  standalone: true,
})
export class AbbreviatedViewsPipe implements PipeTransform {
  private zero = '0'

  transform(value: string): string {
    const len = value.length
    if (len > 6) {
      return value[len - 5] === this.zero
        ? `${value.slice(0, -6)}M`
        : `${value.slice(0, -6)},${value[len - 4]}M`
    }
    if (len > 3) {
      return value[-2] === this.zero
        ? `${value.slice(0, -3)}K`
        : `${value.slice(0, -3)},${value[len - 2]}K`
    }
    return value
  }
}
