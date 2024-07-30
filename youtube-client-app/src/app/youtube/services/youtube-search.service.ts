import { Injectable } from '@angular/core'
import { SearchWordService } from '@core/service/search-word.service'
import { YoutubeHttpService } from '@core/service/youtube-http.service'
import { MILLISECONDS, SECONDS } from '@shared/constants/numbers.const'
import { SearchResponce } from '@youtube/models/search-response.model'
import { catchError, debounceTime, filter, Observable, of, switchMap, tap, throwError } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class YoutubeService {
  private cache: Map<string, { timestamp: number; response: SearchResponce }> = new Map()

  constructor(
    private wordService: SearchWordService,
    private http: YoutubeHttpService,
  ) {}

  getVideosByWord(): Observable<SearchResponce> {
    return this.wordService.searchWord$.pipe(
      debounceTime(1000),

      switchMap((word) => {
        const dateNow = Date.now()
        const cachedData = this.cache.get(word)
        if (cachedData && cachedData.timestamp < 3 * SECONDS * MILLISECONDS) {
          return of(this.cache.get(word))
        }
        return this.http.getVideoList(word).pipe(
          tap((response) => this.cache.set(word, { timestamp: dateNow, response })),
          catchError((error) => {
            console.error('Error fetching video list:', error)
            return throwError(() => new Error('Error fetching video list'))
          }),
        )
      }),

      filter((response): response is SearchResponce => !!response),

      catchError((error) => {
        console.error('A common error when receiving a video:', error)
        return throwError(() => new Error('A common error when receiving a video'))
      }),
    )
  }
}
