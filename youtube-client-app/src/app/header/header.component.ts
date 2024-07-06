import { Component, EventEmitter, Output } from '@angular/core'

@Component({
  selector: 'youtube-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  @Output() filterBtnClick = new EventEmitter<boolean>()

  @Output() searchQuery = new EventEmitter<string>()

  private input = ''

  toggleFilterBlock(): void {
    this.filterBtnClick.emit()
  }

  searchValue(): void {
    this.searchQuery.emit(this.input)
  }

  putSearchValue(event: Event) {
    if (event.target instanceof HTMLInputElement && event.target.value !== '') {
      this.input = event.target.value.trim()
    }
  }
}
