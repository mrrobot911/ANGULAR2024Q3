import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef, inject, OnInit } from '@angular/core'
import { ToggleFilterBlockService } from '@core/service/toggle-filter-block.service'
import { SearchWordService } from '@core/service/search-word.service'
import { FilterByWordService } from '@youtube/services/filter-by-word.service'
import { FilterByValueService } from '@youtube/services/filter-by-value.service'
import { ButtonsName } from '@shared/enums/buttons-name.enum'
import { map } from 'rxjs'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { watch } from '@shared/helpers/mark-for-check-pipe'
import { FiltersControllerService } from './filters.controller.service'

@Component({
  selector: 'youtube-filters',
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FiltersComponent implements OnInit {
  buttons: ButtonsName[] = Object.values(ButtonsName)

  btnName = ButtonsName

  hasSearchWord!: boolean

  isOpened!: boolean

  private destroyRef = inject(DestroyRef)

  constructor(
    private valueFilterService: FilterByValueService,
    private wordFilterService: FilterByWordService,
    private toggleService: ToggleFilterBlockService,
    private wordSearchService: SearchWordService,
    private filtersControllerService: FiltersControllerService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.wordSearchService.searchWord$
      .pipe(
        map((word) => word.trim().length > 0),
        takeUntilDestroyed(this.destroyRef),
        watch(this.cdr),
      )
      .subscribe((word) => {
        this.hasSearchWord = Boolean(word)
      })

    this.toggleService.isOpen$.pipe(takeUntilDestroyed(this.destroyRef), watch(this.cdr)).subscribe((isOpen) => {
      this.isOpened = isOpen
    })
  }

  sortByWord(word: string) {
    if (this.isOpened && this.hasSearchWord) {
      this.wordFilterService.setFilterWord(word)
    }
  }

  sortByValue(param: ButtonsName) {
    if (this.isOpened && this.hasSearchWord) {
      this.valueFilterService.setFilterWord(param)
    }
  }

  getSortDirectionArrow(name: ButtonsName) {
    if (!this.hasSearchWord) {
      return 'filter'
    }
    return this.filtersControllerService.getSortDirectionArrow(name)
  }
}
