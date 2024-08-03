import { ChangeDetectionStrategy, Component, Inject, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { ButtonType } from '@shared/enums/button-type.enum'
import { ICONS_MAP } from '@core/tokens'
import { SearchItem } from '@youtube/models/search-item.model'
import { YoutubeHttpService } from '@core/service/youtube-http.service'
import { map, Observable } from 'rxjs'
import { IconsMap } from '@shared/models/icons.model'

@Component({
  selector: 'youtube-details-page',
  templateUrl: './youtube-details-page.component.html',
  styleUrl: './youtube-details-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class YoutubeDetailsPageComponent implements OnInit {
  buttonType = ButtonType

  cardData$!: Observable<SearchItem | undefined>

  constructor(
    private youtubeHttpService: YoutubeHttpService,
    private route: ActivatedRoute,
    @Inject(ICONS_MAP) public iconsMap: IconsMap,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')
    if (id) {
      this.cardData$ = this.youtubeHttpService.getVideoById(id).pipe(map(({ items }) => items[0]))
    }
  }
}
