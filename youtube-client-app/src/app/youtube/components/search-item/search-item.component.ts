import { ChangeDetectionStrategy, Component, Input } from '@angular/core'
import { ButtonType } from '@shared/enums/button-type.enum'
import { SearchItem } from '@youtube/models/search-item.model'

@Component({
  selector: 'youtube-search-item',
  templateUrl: './search-item.component.html',
  styleUrl: './search-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchItemComponent {
  buttonType = ButtonType

  @Input() card!: SearchItem
}
