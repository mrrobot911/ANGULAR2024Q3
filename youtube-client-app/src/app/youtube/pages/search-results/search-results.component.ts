import { Component, OnInit, OnDestroy } from '@angular/core'
import { Subscription } from 'rxjs'
import { SearchResponce } from '../../models/search-response.model'
import { SearchItem } from '../../models/search-item.model'
import { HttpSearchService } from '../../services/http-search.service'
import { WordSearchService } from '../../../core/service/word-search.service'
import { FilterByValueService } from '../../services/filter-by-value.service'
import { FilterByWordService } from '../../services/filter-by-word.service'

@Component({
  selector: 'youtube-search-results',
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.scss',
})
export class SearchResultsComponent implements OnInit, OnDestroy {
  private response!: SearchResponce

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
    return this.filterValueService.getDirection()
  }

  getFilterWord() {
    return this.filterWordService.getFilterWord()
  }

  ngOnInit(): void {
    this.subscription = this.searchService.getData().subscribe((resp) => {
      const word = this.searchWordService.getSearchWord()
      this.response = resp
      this.data = resp.items.filter((el) => el.snippet.title.toLowerCase().includes(word))
      this.loaded = true
    })
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe()
  }
}
