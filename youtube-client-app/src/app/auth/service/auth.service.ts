import { Injectable } from '@angular/core'
import { User } from '@auth/models/user.model'
import { LoggerService } from '@core/service/loggers/logger.service'
import { LocalStorageService } from '@core/service/local-storage.service'
import { BehaviorSubject, Observable } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  userName$: Observable<string>

  private userNameSubject: BehaviorSubject<string>

  constructor(
    private loggerService: LoggerService,
    private localStorageService: LocalStorageService,
  ) {
    const user = localStorageService.getUser()
    this.userNameSubject = new BehaviorSubject(user || '')
    this.userName$ = this.userNameSubject.asObservable()
  }

  logIn({ login }: User) {
    this.localStorageService.setUser(login)
    this.userNameSubject.next(login)
    this.loggerService.logMessage(login)
  }

  logOut() {
    this.localStorageService.removeUser()
    this.userNameSubject.next('')
  }

  get isLoggedIn() {
    return this.userNameSubject.value !== ''
  }
}
