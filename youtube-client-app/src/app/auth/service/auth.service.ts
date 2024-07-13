import { Injectable } from '@angular/core'
import { User } from '@auth/models/user-model'
import { LoggerService } from '@core/service/logger.service'
import { BehaviorSubject, Observable } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private namePlaceholder = 'Your Name'

  private user!: User

  private loggedIn = false

  private userNameSubject: BehaviorSubject<string> = new BehaviorSubject<string>(this.namePlaceholder)

  userName$: Observable<string> = this.userNameSubject.asObservable()

  constructor(private logger: LoggerService) {}

  logIn(prop: User) {
    this.user = prop
    localStorage.setItem('user', 'isLogin')
    this.loggedIn = true
    this.userNameSubject.next(this.user.login)
    this.logger.logMessage(this.user.login)
  }

  logOut() {
    this.user = { login: '', password: '' }
    localStorage.removeItem('user')
    this.loggedIn = false
    this.userNameSubject.next(this.namePlaceholder)
  }

  get isLoggedIn() {
    return this.loggedIn
  }

  get userName() {
    return this.userNameSubject.value
  }
}
