import { ChangeDetectionStrategy, ChangeDetectorRef, Component, DestroyRef, inject, OnInit } from '@angular/core'
import { SearchWordService } from '@core/service/search-word.service'
import { ToggleFilterBlockService } from '@core/service/toggle-filter-block.service'
import { NavigationEnd, Router } from '@angular/router'
import { AuthService } from '@auth/service/auth.service'
import { ButtonType } from '@shared/enums/button-type.enum'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { watch } from '@shared/helpers/mark-for-check-pipe'
import { filter } from 'rxjs'

@Component({
  selector: 'youtube-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent implements OnInit {
  isSearchPage!: boolean

  buttonType = ButtonType

  userLogin!: string

  private searchWord!: string

  private namePlaceholder = 'Your Name'

  private destroyRef = inject(DestroyRef)

  constructor(
    private authService: AuthService,
    private router: Router,
    private searchService: SearchWordService,
    private toggleService: ToggleFilterBlockService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.router.events
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        filter((event) => event instanceof NavigationEnd),
        watch(this.cdr),
      )
      .subscribe(() => {
        this.isSearchPage = this.router.url.endsWith('/search')
      })

    this.authService.userName$.pipe(takeUntilDestroyed(this.destroyRef), watch(this.cdr)).subscribe((userName) => {
      this.userLogin = userName === '' ? this.namePlaceholder : userName
    })
  }

  toggleFilterBlock(): void {
    this.toggleService.setToggle()
  }

  toggleLogin() {
    if (this.authService.isLoggedIn) {
      this.authService.logOut()
      this.router.navigate(['/'])
    }
  }

  submitSearch() {
    this.searchService.setSearchWord(this.searchWord)
  }

  putSearchValue(event: Event) {
    if (event.target instanceof HTMLInputElement && event.target.value !== '') {
      this.searchWord = event.target.value.trim()
    }
  }
}
