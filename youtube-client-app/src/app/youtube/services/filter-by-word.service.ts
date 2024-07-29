import { Injectable } from '@angular/core'
import { BehaviorSubject, Observable } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class FilterByWordService {
  filterWord$!: Observable<string>

  private filterWordSubject: BehaviorSubject<string> = new BehaviorSubject('')

  constructor() {
    this.filterWord$ = this.filterWordSubject.asObservable()
  }

  setFilterWord(word: string): void {
    this.filterWordSubject.next(word)
  }

  getSearchWord(): string {
    return this.filterWordSubject.value
  }
}
