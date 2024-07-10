import { Component, Input } from '@angular/core'
import { SearchItem } from '@youtube/models/search-item.model'

@Component({
  selector: 'youtube-activity-stats',
  templateUrl: './activity-stats.component.html',
  styleUrl: './activity-stats.component.scss',
})
export class ActivityStatsComponent {
  @Input() card!: SearchItem
}
