import { Component } from '@angular/core'
import { WordSearchService } from '../../service/word-search.service'
import { ToggleFilterBlockService } from '../../service/toggle-filter-block.service'

@Component({
  selector: 'youtube-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  constructor(
    private searchService: WordSearchService,
    private toggleService: ToggleFilterBlockService,
  ) {}

  private searchWord!: string

  toggleFilterBlock(): void {
    this.toggleService.setToggle()
  }

  submitSearch() {
    if (this.searchWord) {
      this.searchService.setSearchWord(this.searchWord)
    }
  }

  putSearchValue(event: Event) {
    if (event.target instanceof HTMLInputElement && event.target.value !== '') {
      this.searchWord = event.target.value.trim()
    }
  }
}
