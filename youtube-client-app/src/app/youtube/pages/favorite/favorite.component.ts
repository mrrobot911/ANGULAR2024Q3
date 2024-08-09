import { ChangeDetectionStrategy, Component, Inject } from '@angular/core'
import { ICONS_MAP } from '@core/tokens'
import { Store } from '@ngrx/store'
import { selectFavoriteVideo } from '@redux/selectors/youtube.selector'
import { VideoState } from '@redux/state.model'
import { ButtonType } from '@shared/enums/button-type.enum'
import { IconsMap } from '@shared/models/icons.model'
import { SearchItem } from '@youtube/models/search-item.model'
import { Observable } from 'rxjs'

@Component({
  selector: 'youtube-favorite',
  templateUrl: './favorite.component.html',
  styleUrl: './favorite.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FavoriteComponent {
  cards$: Observable<SearchItem[]> = this.store.select(selectFavoriteVideo)

  buttonType = ButtonType

  constructor(
    // eslint-disable-next-line @ngrx/no-typed-global-store
    private readonly store: Store<{ videoState: VideoState }>,
    @Inject(ICONS_MAP) public iconsMap: IconsMap,
  ) {}
}
