import { Injectable } from '@angular/core'
import { ButtonSortName as btnName } from '@shared/enums/button-sort-name.enum'
import { ButtonsName } from '@shared/enums/buttons-name.enum'
import { BehaviorSubject, Observable } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class FilterByValueService {
  private button = ''

  private sortDirectionSubject: BehaviorSubject<btnName> = new BehaviorSubject<btnName>(btnName.NoSort)

  sortDirection$: Observable<btnName> = this.sortDirectionSubject.asObservable()

  setFilterWord(buttonName: ButtonsName): void {
    this.sortDirectionSubject.next(this.computeSortDirection(buttonName))
  }

  getDirection(): btnName {
    return this.sortDirectionSubject.value
  }

  private computeSortDirection(buttonName: ButtonsName): btnName {
    const direction = this.sortDirectionSubject.value

    if (this.button !== buttonName) {
      this.button = buttonName
      return buttonName === ButtonsName.Date ? btnName.DateAsc : btnName.CountAsc
    }

    if (direction === btnName.DateAsc || direction === btnName.DateDesc) {
      return direction === btnName.DateAsc ? btnName.DateDesc : btnName.DateAsc
    }

    return direction === btnName.CountAsc ? btnName.CountDesc : btnName.CountAsc
  }
}
