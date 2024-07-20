import { Injectable } from '@angular/core'
import { WordSearchService } from '@core/service/word-search.service'
import { YoutubeHttpService } from '@core/service/youtube-http.service'
import { SearchResponce } from '@youtube/models/search-response.model'
import { filter, Observable, of, switchMap, tap, timer } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class YoutubeService {
  private cache: Map<string, SearchResponce> = new Map<string, SearchResponce>()

  constructor(
    private wordService: WordSearchService,
    private http: YoutubeHttpService,
  ) {}

  getVideosByWord(): Observable<SearchResponce> {
    return this.wordService.getSearchWord().pipe(
      switchMap((word) => {
        if (this.cache.has(word)) {
          return of(this.cache.get(word))
        }
        const lastWord = word
        return timer(3000).pipe(
          switchMap(() => {
            if (word.length >= 3 && (!this.cache.has(lastWord) || lastWord !== word)) {
              return this.http.getVideoList(word).pipe(tap((response) => this.cache.set(word, response)))
            }
            return of(this.cache.get(lastWord))
          }),
        )
      }),
      filter((response): response is SearchResponce => !!response),
    )
  }
}
