import { Injectable } from '@angular/core'

@Injectable({
  providedIn: 'root',
})
export class FilterByWordService {
  private word = ''

  getFilterWord() {
    return this.word && this.word
  }

  setFilterWord(word: string) {
    this.word = word
  }
}
