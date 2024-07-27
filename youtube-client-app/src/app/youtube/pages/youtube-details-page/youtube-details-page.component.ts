import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef, inject, OnInit } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { ActivatedRoute } from '@angular/router'
import { ButtonType } from '@shared/enums/button-type.enum'
import { watch } from '@shared/helpers/mark-for-check-pipe'
import { SearchItem } from '@youtube/models/search-item.model'
import { HttpSearchService } from '@youtube/services/http-search.service'
import { combineLatest } from 'rxjs'

@Component({
  selector: 'youtube-details-page',
  templateUrl: './youtube-details-page.component.html',
  styleUrl: './youtube-details-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class YoutubeDetailsPageComponent implements OnInit {
  private destroyRef = inject(DestroyRef)

  buttonType = ButtonType

  cardData!: SearchItem

  constructor(
    private searchService: HttpSearchService,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    combineLatest([this.searchService.getData(), this.route.paramMap])
      .pipe(takeUntilDestroyed(this.destroyRef), watch(this.cdr))
      .subscribe(([resp, param]) => {
        const searchItem = resp.items.find((item) => item.id === param.get('id'))
        if (searchItem) this.cardData = searchItem
      })
  }
}
