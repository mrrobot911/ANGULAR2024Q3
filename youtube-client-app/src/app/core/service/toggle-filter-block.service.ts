import { Injectable, signal } from '@angular/core'

@Injectable({
  providedIn: 'root',
})
export class ToggleFilterBlockService {
  isOpen = signal(false)

  setToggle(): void {
    this.isOpen.update((value) => !value)
  }
}
