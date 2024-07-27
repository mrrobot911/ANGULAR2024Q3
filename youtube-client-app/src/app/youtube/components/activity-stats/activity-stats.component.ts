import { ChangeDetectionStrategy, Component, Input } from '@angular/core'
import { ZERO } from '@shared/constants/numbers.const'
import { SearchItem } from '@youtube/models/search-item.model'

@Component({
  selector: 'youtube-activity-stats',
  templateUrl: './activity-stats.component.html',
  styleUrl: './activity-stats.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActivityStatsComponent {
  @Input() card!: SearchItem

  iconsMap: Record<string, string> = {
    viewCount: 'visibility',
    likeCount: 'favorite',
    dislikeCount: 'heart_broken',
    commentCount: 'filter_none',
  }

  get statisticsEntries() {
    return Object.entries(this.card.statistics)
      .map(([key, value]) => ({
        key,
        value,
      }))
      .filter(({ value }) => value !== ZERO)
  }
}
