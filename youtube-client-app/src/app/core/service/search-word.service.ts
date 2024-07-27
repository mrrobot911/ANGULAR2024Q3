import { Injectable } from '@angular/core'
import { BehaviorSubject, Observable } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class SearchWordService {
  private searchWordSubject: BehaviorSubject<string> = new BehaviorSubject<string>('')

  searchWord$: Observable<string> = this.searchWordSubject.asObservable()

  setSearchWord(word: string): void {
    this.searchWordSubject.next(word)
  }

  getSearchWord(): string {
    return this.searchWordSubject.value
  }
}
