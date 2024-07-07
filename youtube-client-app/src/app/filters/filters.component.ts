import { Component, EventEmitter, Input, Output } from '@angular/core'
import { FiltersControllerService } from './filters.controller'

@Component({
  selector: 'youtube-filters',
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.scss',
  providers: [FiltersControllerService],
})
export class FiltersComponent {
  @Input() isContent!: string

  @Output() filterWord = new EventEmitter<Array<string>>()

  @Output() filterValue = new EventEmitter<string>()

  buttons: string[] = ['date', 'count', 'search']

  constructor(private service: FiltersControllerService) {}

  sortByWord(param: string, word: string) {
    if (this.isContent) {
      this.filterWord.emit([param, word])
      this.service.resetResults()
    }
  }

  sortByValue(param: string) {
    if (this.isContent) {
      this.filterValue.emit(this.service.sortResults(param))
    }
  }
}
