import { Injectable } from '@angular/core'

@Injectable()
export class FiltersControllerService {
  activeButton = {
    name: '',
    duration: '',
  }

  sortResults(param: string): string {
    if (this.activeButton.name === param) {
      this.activeButton.duration = this.activeButton.duration === 'asc' ? 'desc' : 'asc'
    } else {
      this.activeButton.duration = 'asc'
    }
    this.activeButton.name = param
    return `${param}${this.activeButton.duration[0].toUpperCase()}${this.activeButton.duration.slice(1)}`
  }

  resetResults() {
    this.activeButton.name = ''
    this.activeButton.duration = ''
  }
}
