import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  Inject,
  inject,
  OnInit,
} from '@angular/core'
import { SearchWordService } from '@core/service/search-word.service'
import { ToggleFilterBlockService } from '@core/service/toggle-filter-block.service'
import { NavigationEnd, Router } from '@angular/router'
import { AuthService } from '@auth/service/auth.service'
import { ButtonType } from '@shared/enums/button-type.enum'
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'
import { watch } from '@shared/helpers/mark-for-check-pipe'
import { filter, Observable } from 'rxjs'
import { ICONS_MAP } from '@core/tokens'
import { IconsMap } from '@shared/models/icons.model'

@Component({
  selector: 'youtube-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent implements OnInit {
  isSearchPage!: boolean

  buttonType = ButtonType

  userName$!: Observable<string>

  private destroyRef = inject(DestroyRef)

  constructor(
    private authService: AuthService,
    private router: Router,
    private searchService: SearchWordService,
    private toggleService: ToggleFilterBlockService,
    private cdr: ChangeDetectorRef,
    @Inject(ICONS_MAP) public iconsMap: IconsMap,
  ) {}

  ngOnInit(): void {
    this.isSearchPage = this.router.url.endsWith('youtube')
    this.router.events
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        filter((event) => event instanceof NavigationEnd),
        watch(this.cdr),
      )
      .subscribe(() => {
        this.isSearchPage = this.router.url.endsWith('youtube')
      })

    this.userName$ = this.authService.userName$
  }

  toggleFilterBlock(): void {
    this.toggleService.setToggle()
  }

  logout() {
    if (this.authService.isLoggedIn) {
      this.authService.logOut()
      this.router.navigate(['/auth'])
    }
  }

  putSearchValue(event: Event) {
    if (event.target instanceof HTMLInputElement) {
      this.searchService.setSearchWord(event.target.value.trim())
    }
  }
}
