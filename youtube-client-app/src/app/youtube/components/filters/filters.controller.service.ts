import { inject, Injectable } from '@angular/core'
import { ButtonsName } from '@shared/enums/buttons-name.enum'
import { ButtonSortName } from '@shared/enums/button-sort-name.enum'
import { FilterByValueService } from '@youtube/services/filter-by-value.service'

@Injectable({
  providedIn: 'root',
})
export class FiltersControllerService {
  private valueFilterService = inject(FilterByValueService)

  private btnDirection = ButtonSortName

  private btnName = ButtonsName

  private directionMap = new Map<ButtonsName, Map<ButtonSortName, string>>([
    [
      this.btnName.Date,
      new Map<ButtonSortName, string>([
        [this.btnDirection.DateAsc, 'filter asc'],
        [this.btnDirection.DateDesc, 'filter desc'],
      ]),
    ],
    [
      this.btnName.Count,
      new Map<ButtonSortName, string>([
        [this.btnDirection.CountAsc, 'filter asc'],
        [this.btnDirection.CountDesc, 'filter desc'],
      ]),
    ],
  ])

  getSortDirectionArrow(name: ButtonsName): string {
    return this.directionMap.get(name)?.get(this.valueFilterService.getDirection()) || 'filter'
  }
}
