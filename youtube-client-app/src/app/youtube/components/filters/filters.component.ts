import { ChangeDetectionStrategy, Component } from '@angular/core'
import { ToggleFilterBlockService } from '@core/service/toggle-filter-block.service'
import { WordSearchService } from '@core/service/word-search.service'
import { FilterByWordService } from '@youtube/services/filter-by-word.service'
import { FilterByValueService } from '@youtube/services/filter-by-value.service'
import { ButtonsName } from '@shared/enums/buttons-name.enum'
import { FiltersControllerService } from './filters.controller.service'

@Component({
  selector: 'youtube-filters',
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FiltersComponent {
  buttons: ButtonsName[] = Object.values(ButtonsName)

  btnName = ButtonsName

  constructor(
    private valueFilterService: FilterByValueService,
    private wordFilterService: FilterByWordService,
    private toggleService: ToggleFilterBlockService,
    private wordSearchService: WordSearchService,
    private filtersControllerService: FiltersControllerService,
  ) {}

  sortByWord(word: string) {
    if (this.isOpened && this.hasSearchWord) {
      this.wordFilterService.filterWord = word
    }
  }

  sortByValue(param: string) {
    if (this.isOpened && this.hasSearchWord) {
      this.valueFilterService.direction = param
    }
  }

  get hasSearchWord() {
    return this.wordSearchService.getSearchWord()
  }

  get isOpened() {
    return this.toggleService.getToggleValue()
  }

  getSortDirectionArrow(name: ButtonsName): string {
    if (!this.hasSearchWord) {
      return 'filter'
    }
    return this.filtersControllerService.getSortDirectionArrow(name)
  }
}
