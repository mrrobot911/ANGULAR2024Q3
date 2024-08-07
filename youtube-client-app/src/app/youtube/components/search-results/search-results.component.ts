import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, DestroyRef, inject } from '@angular/core'
import { map, Observable } from 'rxjs'
import { SearchWordService } from '@core/service/search-word.service'
import { FilterByValueService } from '@youtube/services/filter-by-value.service'
import { FilterByWordService } from '@youtube/services/filter-by-word.service'
import { watch } from '@shared/helpers/mark-for-check-pipe'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { ButtonSortName } from '@shared/enums/button-sort-name.enum'
import { Store } from '@ngrx/store'
import { VideoState } from '@redux/state.model'
import { selectSlug, selectVideosPerPage } from '@redux/selectors/youtube.selector'

@Component({
  selector: 'youtube-search-results',
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchResultsComponent implements OnInit {
  items$ = this.store.select(selectVideosPerPage)

  slug$ = this.store.select(selectSlug)

  loaded: boolean = false

  hasWord$!: Observable<boolean>

  filterWord$!: Observable<string>

  filterDirection!: ButtonSortName

  errorMessage: string | null = null

  private destroyRef = inject(DestroyRef)

  constructor(
    // eslint-disable-next-line @ngrx/no-typed-global-store
    private readonly store: Store<{ videoState: VideoState }>,
    private searchWordService: SearchWordService,
    private filterValueService: FilterByValueService,
    private filterWordService: FilterByWordService,
    private cdr: ChangeDetectorRef,
  ) {
    this.items$.subscribe((items) => console.log(`constructor${items}`))
  }

  ngOnInit(): void {
    this.slug$.subscribe((slug) => console.log(`slug ${slug}`))

    this.hasWord$ = this.searchWordService.searchWord$.pipe(map(Boolean))

    this.filterWord$ = this.filterWordService.filterWord$.pipe(map(String))

    this.filterValueService.sortDirection$
      .pipe(takeUntilDestroyed(this.destroyRef), watch(this.cdr))
      .subscribe((direction) => {
        this.filterDirection = direction
      })
  }
}
