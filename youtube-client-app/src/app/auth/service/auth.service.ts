import { Injectable } from '@angular/core'
import { User } from '@auth/models/user.model'
import { LoggerService } from '@core/service/loggers/logger.service'
import { LocalStorageService } from '@core/service/local-storage.service'
import { BehaviorSubject, Observable } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private userNameSubject: BehaviorSubject<string> = new BehaviorSubject<string>('')

  userName$: Observable<string> = this.userNameSubject.asObservable()

  constructor(
    private loggerService: LoggerService,
    private localStorageService: LocalStorageService,
  ) {
    const user = localStorageService.getUser()
    if (user) this.userNameSubject.next(user)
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
    return this.userNameSubject.value !== this.namePlaceholder
  }

  get userName() {
    return this.userNameSubject.value
  }
}
