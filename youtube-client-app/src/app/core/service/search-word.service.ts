import { Injectable } from '@angular/core'
import { BehaviorSubject, debounceTime, Observable } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class SearchWordService {
  private searchWordSubject: BehaviorSubject<string> = new BehaviorSubject<string>('')

  searchWord$: Observable<string> = this.searchWordSubject.asObservable().pipe(debounceTime(1000))

  setSearchWord(word: string): void {
    if (word.length >= 3) {
      this.searchWordSubject.next(word)
    }
  }
}
