import { ChangeDetectionStrategy, Component, Input, Inject } from '@angular/core'
import { ICONS_MAP } from '@core/tokens'
import { SearchItem } from '@youtube/models/search-item.model'

@Component({
  selector: 'youtube-activity-stats',
  templateUrl: './activity-stats.component.html',
  styleUrl: './activity-stats.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActivityStatsComponent {
  @Input() card!: SearchItem

  iconsMap: Record<string, string>

  constructor(@Inject(ICONS_MAP) iconsMap: Record<string, string>) {
    this.iconsMap = iconsMap
  }
}
