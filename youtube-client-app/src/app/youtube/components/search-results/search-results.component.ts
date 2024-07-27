import { Component, OnInit, OnDestroy, ChangeDetectionStrategy } from '@angular/core'
import { combineLatest, Subscription } from 'rxjs'
import { SearchItem } from '@youtube/models/search-item.model'
import { HttpSearchService } from '@youtube/services/http-search.service'
import { WordSearchService } from '@core/service/word-search.service'
import { FilterByValueService } from '@youtube/services/filter-by-value.service'
import { FilterByWordService } from '@youtube/services/filter-by-word.service'

@Component({
  selector: 'youtube-search-results',
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchResultsComponent implements OnInit, OnDestroy {
  data!: SearchItem[]

  loaded: boolean = false

  private subscription!: Subscription

  constructor(
    private searchService: HttpSearchService,
    private searchWordService: WordSearchService,
    private filterValueService: FilterByValueService,
    private filterWordService: FilterByWordService,
  ) {}

  getFilterValue() {
    return this.filterValueService.direction
  }

  getFilterWord() {
    return this.filterWordService.filterWord
  }

  isOpen() {
    return this.searchWordService.getSearchWord()
  }

  ngOnInit(): void {
    this.subscription = combineLatest([
      this.searchService.getData(),
      this.searchWordService.searchWord$,
    ]).subscribe(([resp, word]) => {
      this.data = resp.items.filter((el) => el.snippet.title.toLowerCase().includes(word))
      this.loaded = true
    })
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe()
  }
}
