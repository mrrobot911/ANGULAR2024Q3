import { Component, EventEmitter, Output } from '@angular/core'

@Component({
  selector: 'youtube-filters',
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.scss',
})
export class FiltersComponent {
  @Output() filterBtnClick = new EventEmitter<Array<string | undefined>>()

  lastWord = ''

  sortResults(param: string, word?: string) {
    if (param !== 'search' || (param === 'search' && word !== '' && word !== this.lastWord)) {
      this.lastWord = word || ''
      this.filterBtnClick.emit([param, word])
    }
  }
}
