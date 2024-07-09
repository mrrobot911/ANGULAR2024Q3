import { Injectable } from '@angular/core'

@Injectable({
  providedIn: 'root',
})
export class WordSearchService {
  private inputWord = ''

  getSearchWord() {
    return this.inputWord
  }

  setSearchWord(word: string) {
    this.inputWord = word
  }
}
