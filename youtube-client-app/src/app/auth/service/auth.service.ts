import { Injectable } from '@angular/core'
import { User } from '@auth/models/user.model'
import { LoggerService } from '@core/service/logger.service'
import { BehaviorSubject, Observable } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private user!: User

  private loggedIn = false

  private userNameSubject: BehaviorSubject<string> = new BehaviorSubject<string>('')

  userName$: Observable<string> = this.userNameSubject.asObservable()

  constructor(private loggerService: LoggerService) {}

  logIn(user: User) {
    this.user = user
    localStorage.setItem('user', 'isLogin')
    this.loggedIn = true
    this.userNameSubject.next(this.user.login)
    this.loggerService.logMessage(this.user.login)
  }

  logOut() {
    this.user = { login: '', password: '' }
    localStorage.removeItem('user')
    this.loggedIn = false
    this.userNameSubject.next('')
  }

  get isLoggedIn() {
    return this.loggedIn
  }

  get userName() {
    return this.userNameSubject.value
  }
}
