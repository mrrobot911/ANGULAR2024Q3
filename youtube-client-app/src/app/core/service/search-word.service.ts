import { Injectable } from '@angular/core'
import { BehaviorSubject, Observable } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class SearchWordService {
  private searchWordSubject: BehaviorSubject<string> = new BehaviorSubject<string>('')

  searchWord$: Observable<string> = this.searchWordSubject.asObservable()

  setSearchWord(word: string): void {
    if (word.length >= 3) {
      this.searchWordSubject.next(word)
    }
  }

  getSearchWord(): Observable<string> {
    return this.searchWord$
  }

  isOpen(): boolean {
    return Boolean(this.searchWordSubject.value)
  }
}
