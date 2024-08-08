import { ChangeDetectionStrategy, Component, Input, Inject, OnInit, DestroyRef, inject } from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { ICONS_MAP } from '@core/tokens'
import { Store } from '@ngrx/store'
import { videoActions } from '@redux/actions/youtube.actions'
import { selectFavoriteStatus } from '@redux/selectors/youtube.selector'
import { VideoState } from '@redux/state.model'
import { ButtonType } from '@shared/enums/button-type.enum'
import { IconsMap } from '@shared/models/icons.model'
import { SearchItem } from '@youtube/models/search-item.model'

@Component({
  selector: 'youtube-activity-stats',
  templateUrl: './activity-stats.component.html',
  styleUrl: './activity-stats.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActivityStatsComponent implements OnInit {
  @Input() card!: SearchItem

  buttonType = ButtonType

  isFavorite!: boolean

  private destroyRef = inject(DestroyRef)

  constructor(
    @Inject(ICONS_MAP) public iconsMap: IconsMap,
    // eslint-disable-next-line @ngrx/no-typed-global-store
    private readonly store: Store<{ videoState: VideoState }>,
  ) {}

  ngOnInit() {
    // eslint-disable-next-line @ngrx/no-store-subscription
    this.store
      .select(selectFavoriteStatus(this.card.id))
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((favorite) => {
        this.isFavorite = favorite
      })
  }

  toggleFavorite() {
    if (this.isFavorite) {
      this.store.dispatch(videoActions.removeFavoriteVideo({ id: this.card.id }))
    } else {
      this.store.dispatch(videoActions.addFavoriteVideo({ video: this.card }))
    }
  }
}
