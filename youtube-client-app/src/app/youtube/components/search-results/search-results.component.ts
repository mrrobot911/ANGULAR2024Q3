import { Component, OnInit, ChangeDetectionStrategy, ChangeDetectorRef, DestroyRef, inject } from '@angular/core'
import { map, Observable } from 'rxjs'
import { SearchItem } from '@youtube/models/search-item.model'
import { YoutubeService } from '@youtube/services/youtube-search.service'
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

  isOpen$!: Observable<boolean>

  filterWord$!: Observable<string>

  filterDirection!: ButtonSortName

  errorMessage: string | null = null

  private destroyRef = inject(DestroyRef)

  constructor(
    private youtubeService: YoutubeService,
    private searchWordService: SearchWordService,
    private filterValueService: FilterByValueService,
    private filterWordService: FilterByWordService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.items$ = this.youtubeService.getVideosByWord().pipe(map((result) => result.items))

    this.isOpen$ = this.searchWordService.searchWord$.pipe(map(Boolean))

    this.filterWord$ = this.filterWordService.filterWord$.pipe(map(String))

    this.filterValueService.sortDirection$
      .pipe(takeUntilDestroyed(this.destroyRef), watch(this.cdr))
      .subscribe((direction) => {
        this.filterDirection = direction
      })
  }
}
