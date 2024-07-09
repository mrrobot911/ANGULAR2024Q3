import { Component } from '@angular/core'
import { ToggleFilterBlockService } from '../../../core/service/toggle-filter-block.service'
import { WordSearchService } from '../../../core/service/word-search.service'
import { FilterByWordService } from '../../services/filter-by-word.service'
import { FilterByValueService } from '../../services/filter-by-value.service'

@Component({
  selector: 'youtube-filters',
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.scss',
})
export class FiltersComponent {
  buttons: string[] = ['date', 'count', 'search']

  constructor(
    private valueFilterService: FilterByValueService,
    private wordFilterService: FilterByWordService,
    private toggleService: ToggleFilterBlockService,
    private wordSearchService: WordSearchService,
  ) {}

  sortByWord(word: string) {
    if (this.isOpened()) {
      this.wordFilterService.setFilterWord(word)
    }
  }

  sortByValue(param: string) {
    if (this.isOpened()) {
      this.valueFilterService.setDirection(param)
    }
  }

  hasSearchWord() {
    return this.wordSearchService.getSearchWord()
  }

  isOpened() {
    return this.toggleService.getToggleValue()
  }
}
