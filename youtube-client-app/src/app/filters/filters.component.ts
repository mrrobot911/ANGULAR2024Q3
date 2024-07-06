import { Component, EventEmitter, Output } from '@angular/core'

@Component({
  selector: 'youtube-filters',
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.scss',
})
export class FiltersComponent {
  @Output() filterBtnClick = new EventEmitter<Array<string>>()

  private lastWord = ''

  buttons: string[] = ['date', 'count', 'search']

  activeButton = {
    name: '',
    duration: '',
  }

  sortResults(param: string, word?: string) {
    if (word && param === 'search' && word !== '' && word !== this.lastWord) {
      this.lastWord = word.toLowerCase()
      this.filterBtnClick.emit([param, word.toLowerCase()])
    }
    if (param !== 'search') {
      this.lastWord = ''
      this.filterBtnClick.emit([param])
    }
    if (param !== 'search') {
      if (this.activeButton.name !== param) {
        this.activeButton.duration = 'asc'
      }
      if (this.activeButton.duration === 'asc') {
        this.activeButton.duration = 'desc'
      } else {
        this.activeButton.duration = 'asc'
      }
      this.activeButton.name = param
    } else {
      this.activeButton.name = ''
      this.activeButton.duration = ''
    }
  }
}
