import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  inject,
  Inject,
  OnInit,
} from '@angular/core'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { ActivatedRoute } from '@angular/router'
import { ButtonType } from '@shared/enums/button-type.enum'
import { watch } from '@shared/helpers/mark-for-check-pipe'
import { IconMap, ICONS_MAP } from '@core/tokens'
import { SearchItem } from '@youtube/models/search-item.model'
import { combineLatest, map, Observable } from 'rxjs'
import { YoutubeHttpService } from '@core/service/youtube-http.service'

@Component({
  selector: 'youtube-details-page',
  templateUrl: './youtube-details-page.component.html',
  styleUrl: './youtube-details-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class YoutubeDetailsPageComponent implements OnInit {
  private destroyRef = inject(DestroyRef)

  buttonType = ButtonType

  cardData$!: Observable<SearchItem | undefined>

  constructor(
    private searchService: YoutubeHttpService,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef,
    @Inject(ICONS_MAP) public iconsMap: IconMap,
  ) {}

  ngOnInit(): void {
    this.cardData$ = combineLatest([this.searchService.getVideoById, this.route.paramMap]).pipe(
      takeUntilDestroyed(this.destroyRef),
      watch(this.cdr),
      map(([resp, param]) => resp.item.find((item) => item.id === param.get('id'))),
    )
  }
}
