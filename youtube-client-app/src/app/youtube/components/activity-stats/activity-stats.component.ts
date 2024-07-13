import { Component, Input } from '@angular/core'
import { SearchItem } from '@youtube/models/search-item.model'

@Component({
  selector: 'youtube-activity-stats',
  templateUrl: './activity-stats.component.html',
  styleUrl: './activity-stats.component.scss',
})
export class ActivityStatsComponent {
  @Input() card!: SearchItem

  iconsMap: { [key: string]: string } = {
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
      .filter((entry) => entry.value !== '0')
  }
}
