import { Injectable } from '@angular/core'
import { ButtonSortName as btnName } from '@shared/enums/button-sort-name.enum'
import { ButtonsName } from '@shared/enums/buttons-name.enum'

@Injectable({
  providedIn: 'root',
})
export class FilterByValueService {
  private button = ''

  private sortDirection = btnName.NoSort

  get direction(): btnName {
    return this.sortDirection
  }

  set direction(buttonName: string) {
    if (this.button !== buttonName) {
      this.button = buttonName
      this.sortDirection = buttonName === ButtonsName.Date ? btnName.DateAsc : btnName.CountAsc
    } else if (this.sortDirection === btnName.DateAsc || this.sortDirection === btnName.DateDesc) {
      this.sortDirection = this.sortDirection === btnName.DateAsc ? btnName.DateDesc : btnName.DateAsc
    } else {
      this.sortDirection = this.sortDirection === btnName.CountAsc ? btnName.CountDesc : btnName.CountAsc
    }
  }
}
