import { inject, Injectable } from '@angular/core'
import { ButtonsName } from '@shared/enums/buttons-name.enum'
import { ButtonSortName } from '@shared/enums/button-sort-name.enum'
import { FilterByValueService } from '@youtube/services/filter-by-value.service'

@Injectable({
  providedIn: 'root',
})
export class FiltersControllerService {
  private valueFilterService = inject(FilterByValueService)

  private readonly directionMap: ReadonlyMap<string, 'asc' | 'desc'> = new Map([
    [`${ButtonsName.Date}-${ButtonSortName.DateAsc}`, 'asc'],
    [`${ButtonsName.Date}-${ButtonSortName.DateDesc}`, 'desc'],
    [`${ButtonsName.Count}-${ButtonSortName.CountAsc}`, 'asc'],
    [`${ButtonsName.Count}-${ButtonSortName.CountDesc}`, 'desc'],
  ])

  getSortDirectionArrow(name: ButtonsName): string {
    const directionKey = `${name}-${this.valueFilterService.getDirection()}`
    const direction = this.directionMap.get(directionKey)

    return direction ? `filter ${direction}` : 'filter'
  }
}
