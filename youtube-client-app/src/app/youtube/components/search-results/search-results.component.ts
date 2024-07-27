import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, DestroyRef, inject } from '@angular/core'
import { combineLatest, map, Observable } from 'rxjs'
import { SearchItem } from '@youtube/models/search-item.model'
import { HttpSearchService } from '@youtube/services/http-search.service'
import { SearchWordService } from '@core/service/search-word.service'
import { FilterByValueService } from '@youtube/services/filter-by-value.service'
import { FilterByWordService } from '@youtube/services/filter-by-word.service'
import { watch } from '@shared/helpers/mark-for-check-pipe'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { ButtonSortName } from '@shared/enums/button-sort-name.enum'

@Component({
  selector: 'youtube-search-results',
  templateUrl: './search-results.component.html',
  styleUrl: './search-results.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchResultsComponent implements OnInit {
  items$!: Observable<SearchItem[]>

  loaded: boolean = false

  isOpen: boolean = false

  filterWord!: string

  filterDirection!: ButtonSortName

  private destroyRef = inject(DestroyRef)

  constructor(
    private searchService: HttpSearchService,
    private searchWordService: SearchWordService,
    private filterValueService: FilterByValueService,
    private filterWordService: FilterByWordService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.items$ = combineLatest([this.searchService.getData(), this.searchWordService.searchWord$]).pipe(
      map(([resp, word]) => {
        this.loaded = true
        return resp.items.filter((el) => el.snippet.title.toLowerCase().includes(word))
      }),
    )

    this.searchWordService.searchWord$
      .pipe(takeUntilDestroyed(this.destroyRef), watch(this.cdr))
      .subscribe((word) => {
        this.isOpen = Boolean(word)
      })

    this.filterWordService.filterWord$
      .pipe(takeUntilDestroyed(this.destroyRef), watch(this.cdr))
      .subscribe((word) => {
        this.filterWord = word
      })

    this.filterValueService.sortDirection$
      .pipe(takeUntilDestroyed(this.destroyRef), watch(this.cdr))
      .subscribe((direction) => {
        this.filterDirection = direction
      })
  }
}
