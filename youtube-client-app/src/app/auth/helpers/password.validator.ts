import { AbstractControl, ValidatorFn } from '@angular/forms'

export function passwordValidator(): ValidatorFn {
  return (control: AbstractControl): { [key: string]: { message: string } } | null => {
    const { value } = control

    if (!value) {
      return null
    }

    const hasUpperCase = /[A-Z]/.test(value)
    const hasLowerCase = /[a-z]/.test(value)
    const hasNumeric = /[0-9]/.test(value)
    const hasSpecialChar = /[!@#?\]]/.test(value)
    const hasMinLength = value.length >= 8

    const passwordValid = hasUpperCase && hasLowerCase && hasNumeric && hasSpecialChar && hasMinLength

    if (!passwordValid) {
      return {
        passwordStrength: {
          message: `Your password isn't strong enough.\n Recommendations:\n ${
            (!hasUpperCase || !hasLowerCase) && 'Mixture of both uppercase and lowercase letters.\n'
          }${(!hasLowerCase || !hasUpperCase) && !hasNumeric && 'Mixture of letters and numbers.\n'}${
            !hasSpecialChar && 'Include at least one special character.\n'
          }${!hasMinLength ? 'Make it at least 8 characters long. ' : ''}`,
        },
      }
    }

    return null
  }
}
