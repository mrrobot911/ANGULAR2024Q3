import { Injectable } from '@angular/core'
import { User } from '@auth/models/user.model'
import { LoggerService } from '@core/service/loggers/logger.service'
import { BehaviorSubject, Observable } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private user!: User

  private loggedInSubject: BehaviorSubject<boolean> = new BehaviorSubject(false)

  private userNameSubject: BehaviorSubject<string> = new BehaviorSubject('')

  loggedIn$: Observable<boolean> = this.loggedInSubject.asObservable()

  userName$: Observable<string> = this.userNameSubject.asObservable()

  constructor(private loggerService: LoggerService) {
    const user = localStorage.getItem('user')
    this.loggedInSubject.next(Boolean(user))
    if (user) this.userNameSubject.next(user)
  }

  logIn(prop: User) {
    this.user = prop
    localStorage.setItem('user', this.user.login)
    this.loggedInSubject.next(true)
    this.userNameSubject.next(this.user.login)
    this.loggerService.logMessage(this.user.login)
  }

  logOut() {
    this.user = { login: '', password: '' }
    localStorage.removeItem('user')
    this.loggedInSubject.next(false)
    this.userNameSubject.next('')
  }

  get isLoggedIn() {
    return this.loggedInSubject.value
  }

  get userName() {
    return this.userNameSubject.value
  }
}
