import { Injectable } from '@angular/core'
import { SearchWordService } from '@core/service/search-word.service'
import { YoutubeHttpService } from '@core/service/youtube-http.service'
import { SearchResponce } from '@youtube/models/search-response.model'
import { catchError, filter, Observable, of, switchMap, tap, throwError, timer } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class YoutubeService {
  private cache: Map<string, SearchResponce> = new Map<string, SearchResponce>()

  constructor(
    private wordService: SearchWordService,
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
              return this.http.getVideoList(word).pipe(
                tap((response) => this.cache.set(word, response)),
                catchError((error) => {
                  console.error('Error fetching video list:', error)
                  return throwError(() => new Error('Error fetching video list'))
                }),
              )
            }
            return of(this.cache.get(lastWord))
          }),
          catchError((error) => {
            console.error('Error when requesting a video by word:', error)
            return throwError(() => new Error('Error when requesting a video by word'))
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
