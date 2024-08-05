import { AbstractControl, ValidatorFn } from '@angular/forms'

export function futureDateValidator(): ValidatorFn {
  return (control: AbstractControl): { [key: string]: boolean } | null => {
    const date = new Date(control.value)
    return date > new Date() ? { futureDate: true } : null
  }
}
