import { Component, OnInit, OnDestroy, OnChanges, Input, SimpleChanges } from '@angular/core'
import { Subscription } from 'rxjs'
import { SearchResponce } from '../../models/search-response.model'
import { SearchItem } from '../../models/search-item.model'
import { SearchService } from '../../services/search.service'

@Component({
  selector: 'youtube-search-results',
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.scss',
})
export class SearchResultsComponent implements OnInit, OnDestroy, OnChanges {
  private response!: SearchResponce

  data!: SearchItem[]

  loaded: boolean = false

  private subscription!: Subscription

  @Input() filterWord!: Array<string>

  @Input() filterValue!: string

  @Input() searchStr!: string

  constructor(private searchService: SearchService) {}

  ngOnInit(): void {
    this.subscription = this.searchService.getData().subscribe((resp) => {
      this.response = resp
      this.data = resp.items.filter((el) => el.snippet.title.toLowerCase().includes(this.searchStr))
      this.loaded = true
    })
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['searchStr'] && !changes['searchStr'].firstChange) {
      this.data = this.response.items.filter((el) => el.snippet.title.toLowerCase().includes(this.searchStr))
    }
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe()
  }
}
