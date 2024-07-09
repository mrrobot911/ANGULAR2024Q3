import { Injectable } from '@angular/core'
import { ButtonName } from '../../shared/enums/buttonName'

@Injectable({
  providedIn: 'root',
})
export class FilterByValueService {
  private button = ''

  private sortDirection = ButtonName.NoSort

  getDirection(): ButtonName {
    return this.sortDirection
  }

  setDirection(buttonName: string) {
    if (buttonName === 'date' && this.button !== buttonName) {
      this.button = buttonName
      this.sortDirection = ButtonName.DateAsc
    } else if (buttonName === 'date' && this.button === buttonName) {
      this.sortDirection = this.sortDirection === ButtonName.DateDesc ? ButtonName.DateAsc : ButtonName.DateDesc
    } else if (buttonName === 'count' && this.button !== buttonName) {
      this.button = buttonName
      this.sortDirection = ButtonName.CountAsc
    } else if (buttonName === 'count' && this.button === buttonName) {
      this.sortDirection = this.sortDirection === ButtonName.CountDesc ? ButtonName.CountAsc : ButtonName.CountDesc
    } else {
      this.sortDirection = ButtonName.NoSort
    }
  }
}
