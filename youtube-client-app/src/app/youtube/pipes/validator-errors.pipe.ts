import { Pipe, PipeTransform } from '@angular/core'
import { AbstractControl } from '@angular/forms'

@Pipe({
  name: 'validatorErrors',
})
export class ValidatorErrorsPipe implements PipeTransform {
  transform(control: AbstractControl | null, validator: string): boolean {
    if (!control) {
      return false
    }
    return control?.errors?.[validator]
  }
}
