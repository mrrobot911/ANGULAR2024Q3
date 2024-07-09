import { Injectable } from '@angular/core'

@Injectable({
  providedIn: 'root',
})
export class ToggleFilterBlockService {
  private isOpen = false

  setToggle() {
    this.isOpen = !this.isOpen
  }

  getToggleValue() {
    return this.isOpen
  }
}
