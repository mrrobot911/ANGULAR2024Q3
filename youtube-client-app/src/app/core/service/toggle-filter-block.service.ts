import { Injectable } from '@angular/core'
import { BehaviorSubject, Observable } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class ToggleFilterBlockService {
  private isOpenSubject: BehaviorSubject<boolean> = new BehaviorSubject(false)

  isOpen$: Observable<boolean> = this.isOpenSubject.asObservable()

  setToggle(): void {
    this.isOpenSubject.next(!this.isOpenSubject.value)
  }

  getToggleValue(): boolean {
    return this.isOpenSubject.value
  }
}
