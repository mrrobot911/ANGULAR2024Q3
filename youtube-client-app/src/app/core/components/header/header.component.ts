import { Component, OnDestroy, OnInit } from '@angular/core'
import { WordSearchService } from '@core/service/word-search.service'
import { ToggleFilterBlockService } from '@core/service/toggle-filter-block.service'
import { NavigationEnd, Router } from '@angular/router'
import { AuthService } from '@auth/service/auth.service'
import { Subscription } from 'rxjs'
import { ButtonType } from '@shared/enums/buttonType'

@Component({
  selector: 'youtube-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit, OnDestroy {
  isSearchPage: boolean = true

  buttonType = ButtonType

  UserLogin!: string

  private userNameSubscription!: Subscription

  constructor(
    private auth: AuthService,
    private router: Router,
    private searchService: WordSearchService,
    private toggleService: ToggleFilterBlockService,
  ) {}

  private searchWord!: string

  private namePlaceholder = 'Your Name'

  ngOnInit(): void {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.isSearchPage = this.router.url.endsWith('/search')
      }
    })
    this.userNameSubscription = this.auth.userName$.subscribe((userName) => {
      this.UserLogin = userName === '' ? this.namePlaceholder : userName
    })
  }

  ngOnDestroy(): void {
    this.userNameSubscription.unsubscribe()
  }

  toggleFilterBlock(): void {
    this.toggleService.setToggle()
  }

  toggleLogin() {
    if (this.auth.isLoggedIn) {
      this.auth.logOut()
      this.router.navigate(['/'])
    }
  }

  submitSearch() {
    if (this.searchWord) {
      this.searchService.setSearchWord(this.searchWord)
    }
  }

  putSearchValue(event: Event) {
    if (event.target instanceof HTMLInputElement && event.target.value !== '') {
      this.searchWord = event.target.value.trim()
    }
  }
}
