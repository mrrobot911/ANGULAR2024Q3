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

  @Output() filterBtnClick = new EventEmitter<Array<string>>()

  buttons: string[] = ['date', 'count', 'search']

  constructor(private service: FiltersControllerService) {}

  get activeButton() {
    return this.service.activeButton
  }

  sortResults(param: string, word?: string) {
    if (this.isContent) {
      const results = this.service.sortResults(param, word)
      if (results) {
        this.filterBtnClick.emit(results)
      }
    }
  }
}
