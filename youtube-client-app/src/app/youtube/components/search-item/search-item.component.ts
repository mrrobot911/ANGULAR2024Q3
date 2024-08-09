import { ChangeDetectionStrategy, Component, Input } from '@angular/core'
import { Store } from '@ngrx/store'
import { videoActions } from '@redux/actions/youtube.actions'
import { VideoState } from '@redux/state.model'
import { ButtonType } from '@shared/enums/button-type.enum'
import { CustomSearchItem } from '@youtube/models/custom-search-item.model'
import { SearchItem } from '@youtube/models/search-item.model'

@Component({
  selector: 'youtube-search-item',
  templateUrl: './search-item.component.html',
  styleUrl: './search-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchItemComponent {
  buttonType = ButtonType

  @Input() card!: SearchItem | CustomSearchItem

  // eslint-disable-next-line @ngrx/no-typed-global-store
  constructor(private readonly store: Store<{ videoState: VideoState }>) {}

  get searchItemCard(): SearchItem | null {
    return 'statistics' in this.card ? this.card : null
  }

  removeCustomCard(id: string) {
    this.store.dispatch(videoActions.removeCustomVideo({ id }))
  }
}
