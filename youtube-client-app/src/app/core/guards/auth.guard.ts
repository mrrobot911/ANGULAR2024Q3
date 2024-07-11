import { Injectable } from '@angular/core'
import { CanLoad, Route, Router } from '@angular/router'
import { AuthService } from '@auth/service/auth.service'
import { Observable } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class YoutubeAuthGuard implements CanLoad {
  public urlFrom!: string

  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  canLoad(route: Route): Observable<boolean> | Promise<boolean> | boolean {
    this.urlFrom = route.path || ''
    const { isLoggedIn } = this.authService

    if (isLoggedIn) {
      return true
    }
    this.router.navigate(['/auth'])
    return false
  }
}
