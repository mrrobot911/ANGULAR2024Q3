import { Injectable, Inject } from '@angular/core'
import { storageKeyPrefix, windowGlobal } from '@core/tokens'

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  private readonly storage: Storage

  private readonly prefix: string

  constructor(@Inject(windowGlobal) window: Window, @Inject(storageKeyPrefix) prefix: string) {
    this.storage = window.localStorage
    this.prefix = prefix
  }

  getUser() {
    const user = this.storage.getItem(`${this.prefix}user`)
    return user && JSON.parse(user)
  }

  setUser(user: string) {
    this.storage.setItem(`${this.prefix}user`, JSON.stringify(user))
  }

  removeUser() {
    this.storage.removeItem(`${this.prefix}user`)
  }
}
