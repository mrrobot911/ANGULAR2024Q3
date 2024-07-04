import { Component, OnInit, OnDestroy } from '@angular/core'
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

  private subscription!: Subscription

  constructor(private searchService: SearchService) {}

  ngOnInit(): void {
    this.subscription = this.searchService.getData().subscribe((response) => {
      this.data = response
      console.log(this.data)
    })
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe()
  }
}
