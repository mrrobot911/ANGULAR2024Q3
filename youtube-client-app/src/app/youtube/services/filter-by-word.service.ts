import { Injectable } from '@angular/core'

@Injectable({
  providedIn: 'root',
})
export class FilterByWordService {
  private word = ''

  get filterWord() {
    return this.word && this.word
  }

  set filterWord(word: string) {
    this.word = word
  }
}
