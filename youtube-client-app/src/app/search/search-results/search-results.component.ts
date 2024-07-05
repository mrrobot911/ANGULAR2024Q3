import { Component, OnInit, OnDestroy, Input } from '@angular/core'
import { Subscription } from 'rxjs'
import { SearchResponce } from '../search-response.model'
import { SearchService } from '../search.service'

@Component({
  selector: 'youtube-search-results',
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.scss',
})
export class SearchResultsComponent implements OnInit, OnDestroy {
  data!: SearchResponce

  loaded: boolean = false

  private subscription!: Subscription

  @Input() filterParams!: Array<string | undefined>

  constructor(private searchService: SearchService) {}

  ngOnInit(): void {
    this.subscription = this.searchService.getData().subscribe((response) => {
      this.data = response
      this.loaded = true
    })
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe()
  }
}
