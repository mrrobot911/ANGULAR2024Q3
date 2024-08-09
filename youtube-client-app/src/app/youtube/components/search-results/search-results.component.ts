import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  DestroyRef,
  inject,
  Inject,
} from '@angular/core'
import { map, Observable } from 'rxjs'
import { SearchWordService } from '@core/service/search-word.service'
import { FilterByValueService } from '@youtube/services/filter-by-value.service'
import { FilterByWordService } from '@youtube/services/filter-by-word.service'
import { watch } from '@shared/helpers/mark-for-check-pipe'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { ButtonSortName } from '@shared/enums/button-sort-name.enum'
import { Store } from '@ngrx/store'
import { VideoState } from '@redux/state.model'
import { selectIsLoading, selectPage, selectVideosPerPage } from '@redux/selectors/youtube.selector'
import { ButtonType } from '@shared/enums/button-type.enum'
import { videoActions } from '@redux/actions/youtube.actions'
import { IconsMap } from '@shared/models/icons.model'
import { ICONS_MAP } from '@core/tokens'

@Component({
  selector: 'youtube-search-results',
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchResultsComponent implements OnInit {
  buttonType = ButtonType

  pageNumber = 0

  items$ = this.store.select(selectVideosPerPage)

  isLoading$ = this.store.select(selectIsLoading)

  hasWord$!: Observable<boolean>

  filterWord$!: Observable<string>

  filterDirection!: ButtonSortName

  errorMessage: string | null = null

  private destroyRef = inject(DestroyRef)

  constructor(
    @Inject(ICONS_MAP) public iconsMap: IconsMap,
    // eslint-disable-next-line @ngrx/no-typed-global-store
    private readonly store: Store<{ videoState: VideoState }>,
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
    // eslint-disable-next-line @ngrx/no-store-subscription
    this.store
      .select(selectPage)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((number) => {
        this.pageNumber = number
      })
  }

  prevPage() {
    if (this.pageNumber <= 0) {
      return
    }
    this.store.dispatch(videoActions.changePageNumber({ number: -1 }))
  }

  nextPage() {
    this.store.dispatch(videoActions.changePageNumber({ number: 1 }))
  }
}
