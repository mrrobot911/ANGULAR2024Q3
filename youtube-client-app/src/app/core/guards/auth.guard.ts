import { Injectable } from '@angular/core'
import { CanActivate, CanLoad, Router, UrlTree } from '@angular/router'
import { AuthService } from '@auth/service/auth.service'

@Injectable({
  providedIn: 'root',
})
export class YoutubeAuthGuard implements CanActivate, CanLoad {
  public urlFrom!: string

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  private checkAuthState(): boolean | UrlTree {
    if (this.authService.isLoggedIn) {
      return this.authService.isLoggedIn
    }
    return this.router.createUrlTree(['/auth'])
  }

  canActivate() {
    return this.checkAuthState()
  }

  canLoad() {
    return this.checkAuthState()
  }
}
