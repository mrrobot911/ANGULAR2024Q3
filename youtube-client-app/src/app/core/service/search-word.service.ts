import { Injectable } from '@angular/core'
import { Store } from '@ngrx/store'
import { videoActions } from '@redux/actions/youtube.actions'
import { BehaviorSubject, debounceTime, filter, Observable, shareReplay, tap } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class SearchWordService {
  private searchWordSubject: BehaviorSubject<string> = new BehaviorSubject<string>('')

  searchWord$: Observable<string> = this.searchWordSubject.asObservable().pipe(
    debounceTime(1000),
    filter((word) => word.length >= 3),
    tap((word) => this.store.dispatch(videoActions.fetchVideos({ word }))),
    shareReplay(1),
  )

  constructor(private readonly store: Store) {}

  setSearchWord(word: string): void {
    this.searchWordSubject.next(word)
  }
}
