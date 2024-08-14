import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  DestroyRef,
  inject,
  Inject,
  signal,
} from '@angular/core'
import { map, Observable } from 'rxjs'
import { SearchWordService } from '@core/service/search-word.service'
import { FilterByValueService } from '@youtube/services/filter-by-value.service'
import { FilterByWordService } from '@youtube/services/filter-by-word.service'
import { watch } from '@shared/helpers/mark-for-check-pipe'
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop'
import { ButtonSortName } from '@shared/enums/button-sort-name.enum'
import { Store } from '@ngrx/store'
import { selectIsLoading, selectPage } from '@redux/selectors/youtube.selector'
import { ButtonType } from '@shared/enums/button-type.enum'
import { videoActions } from '@redux/actions/youtube.actions'
import { IconsMap } from '@shared/models/icons.model'
import { ICONS_MAP } from '@core/tokens'
import { YoutubeHttpService } from '@core/service/youtube-http.service'

@Component({
  selector: 'youtube-search-results',
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchResultsComponent implements OnInit {
  buttonType = ButtonType

  pageNumber = signal(0)

  itemsSignal = this.youtubeHttpService.videoListSignal

  errorSignal = this.youtubeHttpService.errorSignal

  isLoading$ = this.store.select(selectIsLoading)

  hasWord$!: Observable<boolean>

  filterWord$!: Observable<string>

  filterDirection!: ButtonSortName

  errorMessage: string | null = null

  private destroyRef = inject(DestroyRef)

  constructor(
    @Inject(ICONS_MAP) public iconsMap: IconsMap,
    private readonly store: Store,
    private youtubeHttpService: YoutubeHttpService,
    private searchWordService: SearchWordService,
    private filterValueService: FilterByValueService,
    private filterWordService: FilterByWordService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.hasWord$ = this.searchWordService.searchWord$.pipe(map(Boolean))

    this.filterWord$ = this.filterWordService.filterWord$.pipe(map(String))

    this.filterValueService.sortDirection$
      .pipe(takeUntilDestroyed(this.destroyRef), watch(this.cdr))
      .subscribe((direction) => {
        this.filterDirection = direction
      })
    this.pageNumber.update((pre) => toSignal(this.store.select(selectPage))() ?? pre)
  }

  prevPage() {
    if (this.pageNumber() <= 0) {
      return
    }
    this.store.dispatch(videoActions.changePageNumber({ number: -1 }))
  }

  nextPage() {
    this.store.dispatch(videoActions.changePageNumber({ number: 1 }))
  }
}
