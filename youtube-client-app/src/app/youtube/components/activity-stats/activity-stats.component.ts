import { ChangeDetectionStrategy, Component, Input, Inject } from '@angular/core'
import { ICONS_MAP } from '@core/tokens'
import { IconsMap } from '@shared/models/icons.model'
import { SearchItem } from '@youtube/models/search-item.model'

@Component({
  selector: 'youtube-activity-stats',
  templateUrl: './activity-stats.component.html',
  styleUrl: './activity-stats.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActivityStatsComponent {
  @Input() card!: SearchItem

  constructor(@Inject(ICONS_MAP) public iconsMap: IconsMap) {}
}
