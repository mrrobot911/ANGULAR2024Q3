import { inject, Injectable } from '@angular/core'
import { ButtonsName } from '@shared/enums/buttonsName'
import { ButtonSortName } from '@shared/enums/buttonSortName'
import { FilterByValueService } from '@youtube/services/filter-by-value.service'

@Injectable({
  providedIn: 'root',
})
export class FiltersControllerService {
  private btnDirection = ButtonSortName

  private btnName = ButtonsName

  private valueFilterService = inject(FilterByValueService)

  getSortDirectionArrow(name: ButtonsName): string {
    if (name === this.btnName.Date && this.valueFilterService.direction === this.btnDirection.DateAsc) {
      return 'filter asc'
    }
    if (name === this.btnName.Date && this.valueFilterService.direction === this.btnDirection.DateDesc) {
      return 'filter desc'
    }
    if (name === this.btnName.Count && this.valueFilterService.direction === this.btnDirection.CountAsc) {
      return 'filter asc'
    }
    if (name === this.btnName.Count && this.valueFilterService.direction === this.btnDirection.CountDesc) {
      return 'filter desc'
    }
    return 'filter'
  }
}
