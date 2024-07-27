import { Injectable } from '@angular/core'
import { CanActivate, CanLoad, Router, UrlTree } from '@angular/router'
import { AuthService } from '@auth/service/auth.service'

@Injectable({
  providedIn: 'root',
})
export class YoutubeAuthGuard implements CanActivate, CanLoad {
  urlFrom!: string

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  canActivate() {
    return this.checkAuthState()
  }

  canLoad() {
    return this.checkAuthState()
  }

  private checkAuthState(): boolean | UrlTree {
    return this.authService.isLoggedIn || this.router.createUrlTree(['/auth'])
  }
}
