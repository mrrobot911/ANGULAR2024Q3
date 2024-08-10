import { ChangeDetectionStrategy, Component, Inject } from '@angular/core'
import { ICONS_MAP } from '@core/tokens'
import { Store } from '@ngrx/store'
import { selectFavoriteVideo } from '@redux/selectors/youtube.selector'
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
    private readonly store: Store,
    @Inject(ICONS_MAP) public iconsMap: IconsMap,
  ) {}
}
