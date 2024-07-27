import { ChangeDetectionStrategy, Component, OnDestroy, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { ButtonType } from '@shared/enums/button-type.enum'
import { SearchItem } from '@youtube/models/search-item.model'
import { HttpSearchService } from '@youtube/services/http-search.service'
import { combineLatest, Subscription } from 'rxjs'

@Component({
  selector: 'youtube-details-page',
  templateUrl: './youtube-details-page.component.html',
  styleUrl: './youtube-details-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class YoutubeDetailsPageComponent implements OnInit, OnDestroy {
  buttonType = ButtonType

  private subscription!: Subscription

  cardData!: SearchItem

  constructor(
    private searchService: HttpSearchService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.subscription = combineLatest([this.searchService.getData(), this.route.paramMap]).subscribe(
      ([resp, param]) => {
        const searchItem = resp.items.find((item) => item.id === param.get('id'))
        if (searchItem) this.cardData = searchItem
      },
    )
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe()
    }
  }
}
