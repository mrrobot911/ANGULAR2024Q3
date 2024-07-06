import { Injectable } from '@angular/core'

@Injectable()
export class FiltersControllerService {
  private lastWord = ''

  activeButton = {
    name: '',
    duration: '',
  }

  sortResults(param: string, word?: string) {
    if (word && param === 'search' && word !== this.lastWord) {
      this.lastWord = word.toLowerCase()
      return [param, this.lastWord]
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
      this.lastWord = ''
      return [param]
    }
    if (word) {
      this.activeButton.name = ''
      this.activeButton.duration = ''
    }
    return null
  }
}
