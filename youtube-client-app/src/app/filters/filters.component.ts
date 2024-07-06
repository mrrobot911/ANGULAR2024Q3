import { Component, EventEmitter, Output } from '@angular/core'

@Component({
  selector: 'youtube-filters',
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.scss',
})
export class FiltersComponent {
  @Output() filterBtnClick = new EventEmitter<Array<string>>()

  private lastWord = ''

  sortResults(param: string, word?: string) {
    if (word && param === 'search' && word !== '' && word !== this.lastWord) {
      this.lastWord = word.toLowerCase()
      this.filterBtnClick.emit([param, word.toLowerCase()])
    } else if (param !== 'search') {
      this.lastWord = ''
      this.filterBtnClick.emit([param])
    }
  }
}
