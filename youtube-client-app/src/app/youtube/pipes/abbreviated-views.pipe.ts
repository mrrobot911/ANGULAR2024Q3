import { Pipe, PipeTransform } from '@angular/core'
import { ZERO } from '@shared/constants/numbers.const'

@Pipe({
  name: 'abbreviatedViews',
  standalone: true,
})
export class AbbreviatedViewsPipe implements PipeTransform {
  transform(value: string): string {
    const len = value.length
    if (len > 6) {
      const roundingToMillion = value.slice(0, -6)
      const remainderOfMillion = value[len - 5] === ZERO ? '' : `,${value[len - 4]}M`
      return `${roundingToMillion}${remainderOfMillion}`
    }
    if (len > 3) {
      const roundingToThousand = value.slice(0, -3)
      const remainderOfThousand = value[-2] === ZERO ? '' : `,${value[len - 2]}K`
      return `${roundingToThousand}${remainderOfThousand}`
    }
    return value
  }
}
