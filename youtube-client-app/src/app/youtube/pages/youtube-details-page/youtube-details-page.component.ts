import { ChangeDetectionStrategy, Component, Inject, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { ButtonType } from '@shared/enums/button-type.enum'
import { ICONS_MAP } from '@core/tokens'
import { SearchItem } from '@youtube/models/search-item.model'
import { Observable } from 'rxjs'
import { IconsMap } from '@shared/models/icons.model'
import { Store } from '@ngrx/store'
import { VideoState } from '@redux/state.model'
import { selectVideoById } from '@redux/selectors/youtube.selector'
import { CustomSearchItem } from '@youtube/models/custom-search-item.model'

@Component({
  selector: 'youtube-details-page',
  templateUrl: './youtube-details-page.component.html',
  styleUrl: './youtube-details-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class YoutubeDetailsPageComponent implements OnInit {
  buttonType = ButtonType

  cardData$!: Observable<SearchItem | CustomSearchItem | undefined>

  constructor(
    // eslint-disable-next-line @ngrx/no-typed-global-store
    private readonly store: Store<{ videoState: VideoState }>,
    private route: ActivatedRoute,
    @Inject(ICONS_MAP) public iconsMap: IconsMap,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')
    if (id) {
      this.cardData$ = this.store.select(selectVideoById(id))
    }
  }

  // eslint-disable-next-line class-methods-use-this
  searchItemCard(data: SearchItem | CustomSearchItem): SearchItem | null {
    return 'statistics' in data ? data : null
  }
}
